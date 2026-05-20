<?php

namespace Database\Seeders\Domain;

use App\Domain\Alert\Enums\AlertSeverity;
use App\Domain\Alert\Enums\AlertStatus;
use App\Domain\Alert\Enums\AlertType;
use App\Domain\Alert\Models\TransparencyAlert;
use App\Domain\Contract\Enums\ContractStatus;
use App\Domain\Contract\Models\Contract;
use App\Domain\Expense\Enums\ExpenseCategory;
use App\Domain\Expense\Models\Expense;
use App\Domain\Municipality\Models\Municipality;
use App\Domain\Supplier\Models\Supplier;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;

class TransparencyDataSeeder extends Seeder
{
    public function run(): void
    {
        mt_srand(20260425);

        $municipalities = Municipality::query()->orderBy('id')->get();
        $suppliers = Supplier::query()->orderBy('id')->get();

        $descriptions = [
            ExpenseCategory::Health->value => [
                'Aquisicao de medicamentos essenciais para unidades basicas',
                'Servicos laboratoriais de media complexidade',
                'Manutencao preventiva de equipamentos de saude',
            ],
            ExpenseCategory::Education->value => [
                'Material pedagogico para a rede municipal',
                'Formacao continuada para equipes escolares',
                'Reforma leve em ambientes de aprendizagem',
            ],
            ExpenseCategory::SocialAssistance->value => [
                'Cestas de apoio a familias acompanhadas pelo CRAS',
                'Oficinas de convivio e acolhimento territorial',
                'Atendimento itinerante de protecao social',
            ],
            ExpenseCategory::Infrastructure->value => [
                'Recuperacao de pavimentacao em vias urbanas',
                'Iluminacao publica em areas de maior fluxo',
                'Manutencao de drenagem em bairros perifericos',
            ],
            ExpenseCategory::Administration->value => [
                'Licenciamento de sistemas administrativos',
                'Servicos de conectividade institucional',
                'Locacao de equipamentos para atendimento publico',
            ],
        ];

        $contractObjects = [
            'Gestao integrada de iluminacao e manutencao urbana',
            'Fornecimento continuado de medicamentos e insumos',
            'Modernizacao de conectividade e suporte tecnico',
            'Apoio logistico para programas socioassistenciais',
            'Material escolar e apoio pedagogico continuado',
        ];

        foreach ($municipalities as $municipalityIndex => $municipality) {
            $prioritySupplierIds = [
                ($municipalityIndex % $suppliers->count()),
                (($municipalityIndex + 2) % $suppliers->count()),
                (($municipalityIndex + 5) % $suppliers->count()),
            ];

            foreach (range(1, 18) as $iteration) {
                $category = ExpenseCategory::cases()[($municipalityIndex + $iteration) % count(ExpenseCategory::cases())];
                $supplierIndex = $iteration % 3 === 0
                    ? ($municipalityIndex + $iteration) % $suppliers->count()
                    : $prioritySupplierIds[$iteration % count($prioritySupplierIds)];
                $supplier = $suppliers[$supplierIndex];
                $descriptionOptions = $descriptions[$category->value];
                $baseAmount = match ($category) {
                    ExpenseCategory::Health => 92_000,
                    ExpenseCategory::Education => 68_000,
                    ExpenseCategory::SocialAssistance => 51_000,
                    ExpenseCategory::Infrastructure => 134_000,
                    ExpenseCategory::Administration => 44_000,
                };

                Expense::query()->create([
                    'municipality_id' => $municipality->id,
                    'supplier_id' => $supplier->id,
                    'description' => $descriptionOptions[$iteration % count($descriptionOptions)],
                    'category' => $category,
                    'amount' => $baseAmount + (($municipalityIndex + 1) * 7_500) + (($iteration % 5) * 9_250),
                    'spent_at' => Carbon::now()->subDays(($municipalityIndex * 8) + $iteration),
                    'source' => 'Portal Transparencia Simulado',
                ]);
            }

            foreach (range(1, 4) as $iteration) {
                $supplier = $suppliers[($municipalityIndex + $iteration) % $suppliers->count()];
                $startedAt = Carbon::now()->subMonths(8 + $iteration)->startOfMonth();
                $endedAt = (clone $startedAt)->addMonths(12 + $iteration);
                $status = $iteration === 3 ? ContractStatus::Expiring : ($iteration === 4 ? ContractStatus::Closed : ContractStatus::Active);

                Contract::query()->create([
                    'municipality_id' => $municipality->id,
                    'supplier_id' => $supplier->id,
                    'contract_number' => sprintf('CLARA-BA-%02d-%02d/2026', $municipalityIndex + 1, $iteration),
                    'object' => $contractObjects[($municipalityIndex + $iteration) % count($contractObjects)],
                    'amount' => 180_000 + ($municipalityIndex * 45_000) + ($iteration * 37_500),
                    'started_at' => $startedAt,
                    'ended_at' => $endedAt,
                    'status' => $status,
                ]);
            }

            $alerts = [
                [
                    'title' => 'Alta concentracao de despesas em um unico fornecedor',
                    'description' => 'As despesas recentes mostram peso relevante em poucos fornecedores, recomendando observacao do processo de contratacao e da diversificacao de compras.',
                    'severity' => AlertSeverity::High,
                    'type' => AlertType::SupplierConcentration,
                    'status' => AlertStatus::Open,
                ],
                [
                    'title' => 'Crescimento incomum de gastos em determinada categoria',
                    'description' => 'A curva de gastos da categoria de infraestrutura acelerou acima da media historica simulada do municipio e merece leitura contextual.',
                    'severity' => AlertSeverity::Medium,
                    'type' => AlertType::CategoryGrowth,
                    'status' => AlertStatus::Monitoring,
                ],
                [
                    'title' => 'Contrato proximo ao vencimento',
                    'description' => 'Um dos contratos com maior impacto financeiro do municipio se aproxima do fim da vigencia e pode exigir acompanhamento da continuidade do servico.',
                    'severity' => AlertSeverity::Low,
                    'type' => AlertType::ContractExpiring,
                    'status' => AlertStatus::Open,
                ],
            ];

            if ($municipalityIndex % 2 === 0) {
                $alerts[] = [
                    'title' => 'Fornecedor com participacao elevada no total do municipio',
                    'description' => 'A participacao de um fornecedor no total movimentado continua acima do patamar considerado confortavel para comparacoes iniciais.',
                    'severity' => AlertSeverity::Critical,
                    'type' => AlertType::SupplierDominance,
                    'status' => AlertStatus::Monitoring,
                ];
            }

            foreach ($alerts as $alertIndex => $alert) {
                TransparencyAlert::query()->create([
                    'municipality_id' => $municipality->id,
                    'title' => $alert['title'],
                    'description' => $alert['description'],
                    'severity' => $alert['severity'],
                    'type' => $alert['type'],
                    'status' => $alert['status'],
                    'detected_at' => Carbon::now()->subDays(($municipalityIndex * 4) + $alertIndex),
                ]);
            }
        }
    }
}
