<?php

namespace App\Application\Dashboard;

use App\Domain\Alert\Enums\AlertStatus;
use App\Domain\Alert\Enums\AlertType;
use App\Domain\Alert\Models\TransparencyAlert;
use App\Domain\Contract\Models\Contract;
use App\Domain\Expense\Enums\ExpenseCategory;
use App\Domain\Expense\Models\Expense;
use App\Domain\Municipality\Models\Municipality;
use App\Domain\Supplier\Models\Supplier;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;

class DashboardService
{
    public function build(?Municipality $municipality = null): array
    {
        $totalExpenses = (float) $this->expenseQuery($municipality)->sum('amount');
        $totalContracts = (float) $this->contractQuery($municipality)->sum('amount');
        $supplierRanking = $this->supplierRanking($municipality);
        $topThreeShare = round($supplierRanking->take(3)->sum('share'), 1);

        return [
            'summary' => [
                'total_expenses' => $totalExpenses,
                'expense_count' => $this->expenseQuery($municipality)->count(),
                'total_contracts' => $totalContracts,
                'contract_count' => $this->contractQuery($municipality)->count(),
                'supplier_count' => $this->supplierCount($municipality),
                'active_alerts' => $this->activeAlertsCount($municipality),
            ],
            'expenses_by_category' => $this->expensesByCategory($municipality),
            'supplier_ranking' => $supplierRanking->values()->all(),
            'recent_alerts' => $this->recentAlerts($municipality)->all(),
            'citizen_reading' => $this->citizenReading($municipality, $topThreeShare, $supplierRanking),
            'citizen_reading_meta' => $this->citizenReadingMeta($municipality, $topThreeShare, $supplierRanking),
            'concentration' => [
                'top_three_share' => $topThreeShare,
                'top_suppliers' => $supplierRanking->take(3)->values()->all(),
            ],
        ];
    }

    public function summary(?Municipality $municipality = null): array
    {
        return $this->build($municipality)['summary'];
    }

    public function expensesByCategory(?Municipality $municipality = null): array
    {
        return $this->expenseQuery($municipality)
            ->selectRaw('category, SUM(amount) as total')
            ->groupBy('category')
            ->orderByDesc('total')
            ->get()
            ->map(function (Expense $expense): array {
                $categoryValue = $expense->getAttribute('category');
                $category = $categoryValue instanceof ExpenseCategory
                    ? $categoryValue
                    : ExpenseCategory::from($categoryValue);

                return [
                    'key' => $category->value,
                    'label' => $category->label(),
                    'total' => (float) $expense->getAttribute('total'),
                ];
            })
            ->values()
            ->all();
    }

    public function supplierRanking(?Municipality $municipality = null, int $limit = 6): Collection
    {
        $totalExpenses = (float) $this->expenseQuery($municipality)->sum('amount');

        $query = Supplier::query()
            ->withSum([
                'expenses as expenses_total' => fn (Builder $builder) => $builder
                    ->when($municipality, fn (Builder $builder) => $builder->whereBelongsTo($municipality)),
            ], 'amount')
            ->withSum([
                'contracts as contracts_total' => fn (Builder $builder) => $builder
                    ->when($municipality, fn (Builder $builder) => $builder->whereBelongsTo($municipality)),
            ], 'amount')
            ->when(
                $municipality,
                fn (Builder $builder) => $builder->where(function (Builder $scopedBuilder) use ($municipality): void {
                    $scopedBuilder
                        ->whereHas('expenses', fn (Builder $expenses) => $expenses->whereBelongsTo($municipality))
                        ->orWhereHas('contracts', fn (Builder $contracts) => $contracts->whereBelongsTo($municipality));
                }),
                fn (Builder $builder) => $builder->where(function (Builder $globalBuilder): void {
                    $globalBuilder->has('expenses')->orHas('contracts');
                }),
            );

        return $query
            ->get()
            ->map(function (Supplier $supplier) use ($totalExpenses): array {
                $expenseTotal = (float) ($supplier->expenses_total ?? 0);
                $contractTotal = (float) ($supplier->contracts_total ?? 0);

                return [
                    'id' => $supplier->id,
                    'name' => $supplier->name,
                    'document' => $supplier->document,
                    'document_type' => $supplier->document_type->label(),
                    'document_type_value' => $supplier->document_type->value,
                    'expense_total' => $expenseTotal,
                    'contract_total' => $contractTotal,
                    'combined_total' => $expenseTotal + $contractTotal,
                    'share' => $totalExpenses > 0 ? round(($expenseTotal / $totalExpenses) * 100, 1) : 0.0,
                ];
            })
            ->filter(fn (array $supplier): bool => $supplier['combined_total'] > 0)
            ->sortByDesc('expense_total')
            ->take($limit)
            ->values();
    }

    public function recentAlerts(?Municipality $municipality = null, int $limit = 6): Collection
    {
        return TransparencyAlert::query()
            ->with('municipality:id,name,state')
            ->when($municipality, fn (Builder $builder) => $builder->whereBelongsTo($municipality))
            ->latest('detected_at')
            ->limit($limit)
            ->get()
            ->map(fn (TransparencyAlert $alert) => [
                'id' => $alert->id,
                'title' => $alert->title,
                'description' => $alert->description,
                'severity' => $alert->severity->value,
                'severity_label' => $alert->severity->label(),
                'type' => $alert->type->value,
                'type_label' => $alert->type->label(),
                'status' => $alert->status->value,
                'status_label' => $alert->status->label(),
                'detected_at' => optional($alert->detected_at)->toDateString(),
                'municipality' => $alert->municipality?->name,
            ])
            ->values();
    }

    public function activeAlertsCount(?Municipality $municipality = null): int
    {
        return TransparencyAlert::query()
            ->when($municipality, fn (Builder $builder) => $builder->whereBelongsTo($municipality))
            ->whereIn('status', [AlertStatus::Open->value, AlertStatus::Monitoring->value])
            ->count();
    }

    private function supplierCount(?Municipality $municipality = null): int
    {
        return Supplier::query()
            ->when(
                $municipality,
                fn (Builder $builder) => $builder->where(function (Builder $scopedBuilder) use ($municipality): void {
                    $scopedBuilder
                        ->whereHas('expenses', fn (Builder $expenses) => $expenses->whereBelongsTo($municipality))
                        ->orWhereHas('contracts', fn (Builder $contracts) => $contracts->whereBelongsTo($municipality));
                }),
                fn (Builder $builder) => $builder->where(function (Builder $globalBuilder): void {
                    $globalBuilder->has('expenses')->orHas('contracts');
                }),
            )
            ->count();
    }

    private function citizenReading(?Municipality $municipality, float $topThreeShare, Collection $supplierRanking): string
    {
        $meta = $this->citizenReadingMeta($municipality, $topThreeShare, $supplierRanking);
        $municipalityText = $meta['municipality_name'] ? "Em {$meta['municipality_name']}," : 'Neste recorte,';
        $leadSupplierName = $meta['lead_supplier_name'] ?? 'os principais fornecedores';

        if (! $meta['has_sufficient_data']) {
            return "{$municipalityText} ainda nao ha despesas suficientes para gerar uma leitura cidada confiavel.";
        }

        $contextSuffix = $meta['lead_supplier_name'] && $meta['lead_supplier_share'] >= 18
            ? " O fornecedor com maior peso hoje e {$leadSupplierName}, liderando a participacao observada."
            : '';

        return "{$municipalityText} os 3 maiores fornecedores concentram {$topThreeShare}% das despesas analisadas. Isso nao prova irregularidade por si so, mas indica um ponto importante para acompanhamento social.{$contextSuffix}";
    }

    private function citizenReadingMeta(?Municipality $municipality, float $topThreeShare, Collection $supplierRanking): array
    {
        $leadSupplier = $supplierRanking->first();

        return [
            'municipality_name' => $municipality?->name,
            'top_three_share' => $topThreeShare,
            'lead_supplier_name' => $leadSupplier['name'] ?? null,
            'lead_supplier_share' => (float) ($leadSupplier['share'] ?? 0),
            'has_sufficient_data' => $topThreeShare > 0,
        ];
    }

    private function expenseQuery(?Municipality $municipality = null): Builder
    {
        return Expense::query()->when(
            $municipality,
            fn (Builder $builder) => $builder->whereBelongsTo($municipality),
        );
    }

    private function contractQuery(?Municipality $municipality = null): Builder
    {
        return Contract::query()->when(
            $municipality,
            fn (Builder $builder) => $builder->whereBelongsTo($municipality),
        );
    }
}
