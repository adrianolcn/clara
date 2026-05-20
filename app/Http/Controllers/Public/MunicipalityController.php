<?php

namespace App\Http\Controllers\Public;

use App\Application\Dashboard\DashboardService;
use App\Domain\Alert\Enums\AlertStatus;
use App\Domain\Municipality\Models\Municipality;
use App\Http\Controllers\Controller;
use App\Http\Requests\Filters\MunicipalityIndexRequest;
use Inertia\Inertia;
use Inertia\Response;

class MunicipalityController extends Controller
{
    public function index(MunicipalityIndexRequest $request): Response
    {
        $search = $request->validated('search');
        $searchTerm = $search ? '%'.mb_strtolower($search).'%' : null;

        $municipalities = Municipality::query()
            ->withSum('expenses', 'amount')
            ->withSum('contracts', 'amount')
            ->withCount([
                'transparencyAlerts as active_alerts_count' => fn ($builder) => $builder->where('status', AlertStatus::Open->value),
            ])
            ->when($searchTerm, fn ($builder, $searchTerm) => $builder->whereRaw('LOWER(name) LIKE ?', [$searchTerm]))
            ->orderBy('name')
            ->paginate(9)
            ->withQueryString()
            ->through(fn (Municipality $municipality) => [
                'id' => $municipality->id,
                'name' => $municipality->name,
                'state' => $municipality->state,
                'ibge_code' => $municipality->ibge_code,
                'population' => $municipality->population,
                'expense_total' => (float) ($municipality->expenses_sum_amount ?? 0),
                'contract_total' => (float) ($municipality->contracts_sum_amount ?? 0),
                'active_alerts_count' => $municipality->active_alerts_count,
            ]);

        return Inertia::render('municipalities/index', [
            'filters' => ['search' => $search],
            'municipalities' => $municipalities,
        ]);
    }

    public function show(Municipality $municipality, DashboardService $dashboardService): Response
    {
        return Inertia::render('municipalities/show', [
            'municipality' => [
                'id' => $municipality->id,
                'name' => $municipality->name,
                'state' => $municipality->state,
                'ibge_code' => $municipality->ibge_code,
                'population' => $municipality->population,
            ],
            'dashboard' => $dashboardService->build($municipality),
        ]);
    }
}
