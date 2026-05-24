<?php

namespace App\Application\Transparency;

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
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;

class TransparencyInsightService
{
    /**
     * @var array<int, \Illuminate\Support\Collection<int, array{id:int,name:string,document:string,document_type:string,document_type_value:string,expense_total:float,contract_total:float,combined_total:float,share:float}>>
     */
    private array $municipalitySupplierRankingCache = [];

    /**
     * @var array<int, array{key:string,total:float,share:float}|null>
     */
    private array $municipalityLeadingCategoryCache = [];

    /**
     * @var array<int, array<int, array{severity:string,count:int}>>
     */
    private array $municipalityAlertsBySeverityCache = [];

    /**
     * @var array<int, \Illuminate\Support\Collection<int, array{id:int,contract_number:string,object:string,amount:float,started_at:?string,ended_at:?string,status:string,status_label:string,supplier:?array{id:int,name:string},municipality:?array{id:int,name:string,state:string},days_to_expire:?int}>>
     */
    private array $municipalityExpiringContractsCache = [];

    public function topThreeConcentration(Municipality $municipality): float
    {
        return round($this->municipalitySupplierRanking($municipality)->take(3)->sum('share'), 1);
    }

    public function leadSupplierForMunicipality(Municipality $municipality): ?array
    {
        return $this->municipalitySupplierRanking($municipality)->first();
    }

    public function leadingCategoryForMunicipality(Municipality $municipality): ?array
    {
        if (array_key_exists($municipality->id, $this->municipalityLeadingCategoryCache)) {
            return $this->municipalityLeadingCategoryCache[$municipality->id];
        }

        $totalExpenses = (float) Expense::query()->whereBelongsTo($municipality)->sum('amount');

        $category = Expense::query()
            ->whereBelongsTo($municipality)
            ->selectRaw('category, SUM(amount) as total')
            ->groupBy('category')
            ->orderByDesc('total')
            ->first();

        if (! $category) {
            return $this->municipalityLeadingCategoryCache[$municipality->id] = null;
        }

        $categoryValue = $category->getAttribute('category');
        $categoryEnum = $categoryValue instanceof ExpenseCategory
            ? $categoryValue
            : ExpenseCategory::from($categoryValue);

        return $this->municipalityLeadingCategoryCache[$municipality->id] = [
            'key' => $categoryEnum->value,
            'total' => (float) $category->getAttribute('total'),
            'share' => $totalExpenses > 0
                ? round(((float) $category->getAttribute('total') / $totalExpenses) * 100, 1)
                : 0.0,
        ];
    }

    public function contractsNearingExpiration(?Municipality $municipality = null, ?Supplier $supplier = null, int $limit = 5): Collection
    {
        $query = Contract::query()
            ->with(['supplier:id,name', 'municipality:id,name,state'])
            ->when($municipality, fn (Builder $builder) => $builder->whereBelongsTo($municipality))
            ->when($supplier, fn (Builder $builder) => $builder->whereBelongsTo($supplier))
            ->where(function (Builder $builder): void {
                $builder
                    ->where('status', ContractStatus::Expiring->value)
                    ->orWhere(function (Builder $nestedBuilder): void {
                        $nestedBuilder
                            ->whereDate('ended_at', '>=', now()->toDateString())
                            ->whereDate('ended_at', '<=', now()->addDays(90)->toDateString());
                    });
            })
            ->orderBy('ended_at')
            ->limit($limit);

        return $query->get()->map(fn (Contract $contract) => $this->contractPayload($contract))->values();
    }

    public function activeContractsForMunicipality(Municipality $municipality, int $limit = 6): Collection
    {
        return Contract::query()
            ->with('supplier:id,name')
            ->whereBelongsTo($municipality)
            ->where('status', ContractStatus::Active->value)
            ->orderByDesc('amount')
            ->limit($limit)
            ->get()
            ->map(fn (Contract $contract) => $this->contractPayload($contract))
            ->values();
    }

    public function elevatedParticipationSuppliers(Municipality $municipality, float $threshold = 25.0, int $limit = 5): Collection
    {
        return $this->municipalitySupplierRanking($municipality)
            ->filter(fn (array $supplier): bool => $supplier['share'] >= $threshold)
            ->take($limit)
            ->values();
    }

    public function alertsBySeverity(Municipality $municipality): array
    {
        if (array_key_exists($municipality->id, $this->municipalityAlertsBySeverityCache)) {
            return $this->municipalityAlertsBySeverityCache[$municipality->id];
        }

        return $this->municipalityAlertsBySeverityCache[$municipality->id] = collect(AlertSeverity::cases())
            ->map(fn (AlertSeverity $severity) => [
                'severity' => $severity->value,
                'count' => TransparencyAlert::query()
                    ->whereBelongsTo($municipality)
                    ->where('severity', $severity->value)
                    ->count(),
            ])
            ->filter(fn (array $row): bool => $row['count'] > 0)
            ->values()
            ->all();
    }

    public function municipalityDetail(Municipality $municipality): array
    {
        $topThreeShare = $this->topThreeConcentration($municipality);
        $leadSupplier = $this->leadSupplierForMunicipality($municipality);
        $leadingCategory = $this->leadingCategoryForMunicipality($municipality);
        $expiringContracts = $this->expiringContractsForMunicipality($municipality);

        return [
            'top_suppliers' => $this->municipalitySupplierRanking($municipality)->take(5)->values()->all(),
            'active_contracts' => $this->activeContractsForMunicipality($municipality)->all(),
            'expiring_contracts' => $expiringContracts->all(),
            'elevated_suppliers' => $this->elevatedParticipationSuppliers($municipality)->all(),
            'alerts_by_severity' => $this->alertsBySeverity($municipality),
            'citizen_reading_meta' => [
                'municipality_name' => $municipality->name,
                'top_three_share' => $topThreeShare,
                'lead_supplier_name' => $leadSupplier['name'] ?? null,
                'lead_supplier_share' => (float) ($leadSupplier['share'] ?? 0),
                'leading_category_key' => $leadingCategory['key'] ?? null,
                'leading_category_share' => (float) ($leadingCategory['share'] ?? 0),
                'expiring_contracts_count' => $expiringContracts->count(),
                'active_contracts_count' => Contract::query()
                    ->whereBelongsTo($municipality)
                    ->where('status', ContractStatus::Active->value)
                    ->count(),
                'elevated_suppliers_count' => $this->elevatedParticipationSuppliers($municipality)->count(),
            ],
        ];
    }

    public function supplierDetail(Supplier $supplier): array
    {
        $expenseTotal = (float) $supplier->expenses()->sum('amount');
        $contractTotal = (float) $supplier->contracts()->sum('amount');
        $combinedTotal = $expenseTotal + $contractTotal;
        $municipalities = $this->supplierMunicipalityPresence($supplier);
        $topMunicipality = $municipalities->first();
        $topCategories = $this->supplierTopCategories($supplier);
        $topCategory = $topCategories->first();
        $contracts = $this->supplierContracts($supplier);
        $expiringContractsCount = $contracts
            ->filter(fn (array $contract): bool => $contract['days_to_expire'] !== null && $contract['days_to_expire'] <= 90)
            ->count();
        $alerts = $this->associatedAlertsForSupplier($supplier);

        return [
            'summary' => [
                'expense_total' => $expenseTotal,
                'contract_total' => $contractTotal,
                'combined_total' => $combinedTotal,
                'municipality_count' => $municipalities->count(),
                'category_count' => $topCategories->count(),
                'associated_alert_count' => $alerts->count(),
            ],
            'municipalities' => $municipalities->all(),
            'top_categories' => $topCategories->all(),
            'contracts' => $contracts->all(),
            'alerts' => $alerts->all(),
            'citizen_reading_meta' => [
                'supplier_name' => $supplier->name,
                'municipality_count' => $municipalities->count(),
                'top_municipality_name' => $topMunicipality['name'] ?? null,
                'top_municipality_share' => $expenseTotal > 0
                    ? round(((float) ($topMunicipality['expense_total'] ?? 0) / $expenseTotal) * 100, 1)
                    : 0.0,
                'top_category_key' => $topCategory['key'] ?? null,
                'top_category_share' => (float) ($topCategory['share'] ?? 0),
                'expiring_contracts_count' => $expiringContractsCount,
                'associated_alert_count' => $alerts->count(),
            ],
        ];
    }

    public function alertPayload(TransparencyAlert $alert): array
    {
        $municipality = $alert->municipality()->first();
        $leadSupplier = $municipality ? $this->leadSupplierForMunicipality($municipality) : null;
        $leadingCategory = $municipality ? $this->leadingCategoryForMunicipality($municipality) : null;
        $expiringContract = $municipality ? $this->expiringContractsForMunicipality($municipality)->first() : null;

        return [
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
            'municipality' => $municipality?->name,
            'citizen_context' => [
                'top_three_share' => $municipality ? $this->topThreeConcentration($municipality) : null,
                'lead_supplier_name' => $leadSupplier['name'] ?? null,
                'lead_supplier_share' => isset($leadSupplier['share']) ? (float) $leadSupplier['share'] : null,
                'dominant_category_key' => $leadingCategory['key'] ?? null,
                'dominant_category_share' => isset($leadingCategory['share']) ? (float) $leadingCategory['share'] : null,
                'expiring_contract_number' => $expiringContract['contract_number'] ?? null,
                'expiring_contract_days_remaining' => $expiringContract['days_to_expire'] ?? null,
                'expiring_contract_supplier_name' => $expiringContract['supplier']['name'] ?? null,
                'elevated_supplier_name' => $leadSupplier['name'] ?? null,
                'elevated_supplier_share' => isset($leadSupplier['share']) ? (float) $leadSupplier['share'] : null,
            ],
        ];
    }

    public function recentAlertsForMunicipality(Municipality $municipality, int $limit = 6): Collection
    {
        return TransparencyAlert::query()
            ->with('municipality:id,name,state')
            ->whereBelongsTo($municipality)
            ->latest('detected_at')
            ->limit($limit)
            ->get()
            ->map(fn (TransparencyAlert $alert) => $this->alertPayload($alert))
            ->values();
    }

    public function presentAlerts(Collection $alerts): Collection
    {
        return $alerts->map(fn (TransparencyAlert $alert) => $this->alertPayload($alert))->values();
    }

    private function municipalitySupplierRanking(Municipality $municipality): Collection
    {
        if (array_key_exists($municipality->id, $this->municipalitySupplierRankingCache)) {
            return $this->municipalitySupplierRankingCache[$municipality->id];
        }

        $totalExpenses = (float) Expense::query()->whereBelongsTo($municipality)->sum('amount');

        return $this->municipalitySupplierRankingCache[$municipality->id] = Supplier::query()
            ->withSum([
                'expenses as expenses_total' => fn (Builder $builder) => $builder->whereBelongsTo($municipality),
            ], 'amount')
            ->withSum([
                'contracts as contracts_total' => fn (Builder $builder) => $builder->whereBelongsTo($municipality),
            ], 'amount')
            ->where(function (Builder $builder) use ($municipality): void {
                $builder
                    ->whereHas('expenses', fn (Builder $expenses) => $expenses->whereBelongsTo($municipality))
                    ->orWhereHas('contracts', fn (Builder $contracts) => $contracts->whereBelongsTo($municipality));
            })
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
            ->values();
    }

    private function expiringContractsForMunicipality(Municipality $municipality): Collection
    {
        if (array_key_exists($municipality->id, $this->municipalityExpiringContractsCache)) {
            return $this->municipalityExpiringContractsCache[$municipality->id];
        }

        return $this->municipalityExpiringContractsCache[$municipality->id] = $this->contractsNearingExpiration($municipality, null, 6);
    }

    private function supplierMunicipalityPresence(Supplier $supplier): Collection
    {
        $expenseTotal = (float) $supplier->expenses()->sum('amount');

        return Municipality::query()
            ->select(['id', 'name', 'state'])
            ->withSum([
                'expenses as supplier_expense_total' => fn (Builder $builder) => $builder->whereBelongsTo($supplier),
            ], 'amount')
            ->withSum([
                'contracts as supplier_contract_total' => fn (Builder $builder) => $builder->whereBelongsTo($supplier),
            ], 'amount')
            ->where(function (Builder $builder) use ($supplier): void {
                $builder
                    ->whereHas('expenses', fn (Builder $expenses) => $expenses->whereBelongsTo($supplier))
                    ->orWhereHas('contracts', fn (Builder $contracts) => $contracts->whereBelongsTo($supplier));
            })
            ->orderBy('name')
            ->get()
            ->map(function (Municipality $municipality) use ($expenseTotal): array {
                $expenseValue = (float) ($municipality->supplier_expense_total ?? 0);
                $contractValue = (float) ($municipality->supplier_contract_total ?? 0);

                return [
                    'id' => $municipality->id,
                    'name' => $municipality->name,
                    'state' => $municipality->state,
                    'expense_total' => $expenseValue,
                    'contract_total' => $contractValue,
                    'combined_total' => $expenseValue + $contractValue,
                    'share_of_supplier_expenses' => $expenseTotal > 0
                        ? round(($expenseValue / $expenseTotal) * 100, 1)
                        : 0.0,
                ];
            })
            ->sortByDesc('expense_total')
            ->values();
    }

    private function supplierTopCategories(Supplier $supplier): Collection
    {
        $totalExpenses = (float) $supplier->expenses()->sum('amount');

        return Expense::query()
            ->whereBelongsTo($supplier)
            ->selectRaw('category, SUM(amount) as total')
            ->groupBy('category')
            ->orderByDesc('total')
            ->get()
            ->map(function (Expense $expense) use ($totalExpenses): array {
                $total = (float) $expense->getAttribute('total');
                $categoryValue = $expense->getAttribute('category');
                $categoryEnum = $categoryValue instanceof ExpenseCategory
                    ? $categoryValue
                    : ExpenseCategory::from($categoryValue);

                return [
                    'key' => $categoryEnum->value,
                    'label' => $categoryEnum->value,
                    'total' => $total,
                    'share' => $totalExpenses > 0 ? round(($total / $totalExpenses) * 100, 1) : 0.0,
                ];
            })
            ->values();
    }

    private function supplierContracts(Supplier $supplier): Collection
    {
        return Contract::query()
            ->with('municipality:id,name,state')
            ->whereBelongsTo($supplier)
            ->orderByDesc('amount')
            ->get()
            ->map(fn (Contract $contract) => $this->contractPayload($contract))
            ->values();
    }

    private function associatedAlertsForSupplier(Supplier $supplier, int $limit = 6): Collection
    {
        $municipalityIds = $supplier->expenses()
            ->pluck('municipality_id')
            ->merge($supplier->contracts()->pluck('municipality_id'))
            ->unique()
            ->values();

        if ($municipalityIds->isEmpty()) {
            return collect();
        }

        return TransparencyAlert::query()
            ->with('municipality:id,name,state')
            ->whereIn('municipality_id', $municipalityIds)
            ->whereIn('type', [
                AlertType::SupplierConcentration->value,
                AlertType::SupplierDominance->value,
                AlertType::ContractExpiring->value,
            ])
            ->latest('detected_at')
            ->get()
            ->filter(function (TransparencyAlert $alert) use ($supplier): bool {
                $municipality = $alert->municipality;

                if (! $municipality) {
                    return false;
                }

                return match ($alert->type) {
                    AlertType::ContractExpiring => Contract::query()
                        ->whereBelongsTo($supplier)
                        ->whereBelongsTo($municipality)
                        ->where(function (Builder $builder): void {
                            $builder
                                ->where('status', ContractStatus::Expiring->value)
                                ->orWhere(function (Builder $nestedBuilder): void {
                                    $nestedBuilder
                                        ->whereDate('ended_at', '>=', now()->toDateString())
                                        ->whereDate('ended_at', '<=', now()->addDays(90)->toDateString());
                                });
                        })
                        ->exists(),
                    AlertType::SupplierConcentration, AlertType::SupplierDominance => collect($this->leadSupplierForMunicipality($municipality))
                        ->get('id') === $supplier->id
                        || $this->elevatedParticipationSuppliers($municipality)->contains(
                            fn (array $row): bool => $row['id'] === $supplier->id
                        ),
                    default => false,
                };
            })
            ->take($limit)
            ->map(fn (TransparencyAlert $alert) => $this->alertPayload($alert))
            ->values();
    }

    private function contractPayload(Contract $contract): array
    {
        $endedAt = $contract->ended_at;
        $daysToExpire = $endedAt && $endedAt->greaterThanOrEqualTo(Carbon::today())
            ? Carbon::today()->diffInDays($endedAt, false)
            : null;

        return [
            'id' => $contract->id,
            'contract_number' => $contract->contract_number,
            'object' => $contract->object,
            'amount' => (float) $contract->amount,
            'started_at' => optional($contract->started_at)->toDateString(),
            'ended_at' => optional($contract->ended_at)->toDateString(),
            'status' => $contract->status->value,
            'status_label' => $contract->status->label(),
            'supplier' => $contract->supplier
                ? [
                    'id' => $contract->supplier->id,
                    'name' => $contract->supplier->name,
                ]
                : null,
            'municipality' => $contract->municipality
                ? [
                    'id' => $contract->municipality->id,
                    'name' => $contract->municipality->name,
                    'state' => $contract->municipality->state,
                ]
                : null,
            'days_to_expire' => $daysToExpire,
        ];
    }
}
