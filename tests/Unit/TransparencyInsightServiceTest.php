<?php

namespace Tests\Unit;

use App\Application\Transparency\TransparencyInsightService;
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
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TransparencyInsightServiceTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_calculates_top_three_concentration_and_lead_supplier(): void
    {
        $municipality = Municipality::factory()->create();
        [$supplierA, $supplierB, $supplierC, $supplierD] = Supplier::factory()->count(4)->create();

        Expense::factory()->for($municipality, 'municipality')->for($supplierA, 'supplier')->create([
            'category' => ExpenseCategory::Infrastructure,
            'amount' => 100000,
        ]);
        Expense::factory()->for($municipality, 'municipality')->for($supplierB, 'supplier')->create([
            'category' => ExpenseCategory::Health,
            'amount' => 80000,
        ]);
        Expense::factory()->for($municipality, 'municipality')->for($supplierC, 'supplier')->create([
            'category' => ExpenseCategory::Education,
            'amount' => 20000,
        ]);
        Expense::factory()->for($municipality, 'municipality')->for($supplierD, 'supplier')->create([
            'category' => ExpenseCategory::Administration,
            'amount' => 10000,
        ]);

        $service = app(TransparencyInsightService::class);

        $this->assertSame(95.2, $service->topThreeConcentration($municipality));
        $this->assertSame($supplierA->id, $service->leadSupplierForMunicipality($municipality)['id']);
        $this->assertSame('infrastructure', $service->leadingCategoryForMunicipality($municipality)['key']);
    }

    public function test_expiring_contracts_ignore_closed_and_already_ended_contracts(): void
    {
        $municipality = Municipality::factory()->create();
        $supplier = Supplier::factory()->create();

        $contracts = [
            'CTR-ATIVO-PROXIMO' => [ContractStatus::Active, now()->addDays(30)],
            'CTR-MARCADO' => [ContractStatus::Expiring, now()->addDays(120)],
            'CTR-ATIVO-DISTANTE' => [ContractStatus::Active, now()->addDays(120)],
            'CTR-ENCERRADO' => [ContractStatus::Closed, now()->addDays(30)],
            'CTR-VENCIDO' => [ContractStatus::Expiring, now()->subDays(10)],
        ];

        foreach ($contracts as $number => [$status, $endedAt]) {
            Contract::factory()->for($municipality, 'municipality')->for($supplier, 'supplier')->create([
                'contract_number' => $number,
                'status' => $status,
                'ended_at' => $endedAt,
            ]);
        }

        $service = app(TransparencyInsightService::class);

        $this->assertSame(
            ['CTR-ATIVO-PROXIMO', 'CTR-MARCADO'],
            $service->contractsNearingExpiration($municipality)->pluck('contract_number')->all(),
        );
        $this->assertSame(2, $service->supplierDetail($supplier)['citizen_reading_meta']['expiring_contracts_count']);
    }

    public function test_it_returns_associated_alerts_for_supplier_detail(): void
    {
        $municipality = Municipality::factory()->create(['name' => 'Nova Esperanca do Claro']);
        $supplier = Supplier::factory()->create(['name' => 'Rede Cidada de Servicos']);
        $secondarySupplier = Supplier::factory()->create();

        Expense::factory()->for($municipality, 'municipality')->for($supplier, 'supplier')->create([
            'category' => ExpenseCategory::Infrastructure,
            'amount' => 150000,
        ]);
        Expense::factory()->for($municipality, 'municipality')->for($secondarySupplier, 'supplier')->create([
            'category' => ExpenseCategory::Health,
            'amount' => 30000,
        ]);

        Contract::factory()->for($municipality, 'municipality')->for($supplier, 'supplier')->create([
            'status' => ContractStatus::Expiring,
            'ended_at' => now()->addDays(25),
        ]);

        TransparencyAlert::factory()->for($municipality, 'municipality')->create([
            'severity' => AlertSeverity::High,
            'status' => AlertStatus::Open,
            'type' => AlertType::SupplierConcentration,
        ]);

        TransparencyAlert::factory()->for($municipality, 'municipality')->create([
            'severity' => AlertSeverity::Low,
            'status' => AlertStatus::Open,
            'type' => AlertType::ContractExpiring,
        ]);

        $detail = app(TransparencyInsightService::class)->supplierDetail($supplier);

        $this->assertCount(2, $detail['alerts']);
        $this->assertSame('Nova Esperanca do Claro', $detail['alerts'][0]['municipality']);
        $this->assertSame('Rede Cidada de Servicos', $detail['citizen_reading_meta']['supplier_name']);
        $this->assertGreaterThan(0, $detail['citizen_reading_meta']['expiring_contracts_count']);
    }
}
