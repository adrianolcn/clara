<?php

namespace App\Http\Controllers\Public;

use App\Application\Dashboard\DashboardService;
use App\Domain\Municipality\Models\Municipality;
use App\Http\Controllers\Controller;
use App\Http\Requests\Filters\DashboardFilterRequest;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(DashboardFilterRequest $request, DashboardService $dashboardService): Response
    {
        $municipality = Municipality::query()->find($request->integer('municipality_id'));

        return Inertia::render('dashboard', [
            'filters' => [
                'municipality_id' => $municipality?->id,
            ],
            'municipalities' => Municipality::query()
                ->orderBy('name')
                ->get(['id', 'name', 'state'])
                ->map(fn (Municipality $item) => [
                    'id' => $item->id,
                    'name' => "{$item->name} / {$item->state}",
                ]),
            'selectedMunicipality' => $municipality ? [
                'id' => $municipality->id,
                'name' => $municipality->name,
                'state' => $municipality->state,
            ] : null,
            'dashboard' => $dashboardService->build($municipality),
        ]);
    }
}
