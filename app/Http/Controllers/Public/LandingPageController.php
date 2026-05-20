<?php

namespace App\Http\Controllers\Public;

use App\Application\Dashboard\DashboardService;
use App\Domain\Municipality\Models\Municipality;
use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class LandingPageController extends Controller
{
    public function __invoke(DashboardService $dashboardService): Response
    {
        $summary = $dashboardService->summary();

        return Inertia::render('welcome', [
            'summary' => $summary,
            'featuredMunicipalities' => Municipality::query()
                ->orderBy('population', 'desc')
                ->take(4)
                ->get(['id', 'name', 'state', 'population'])
                ->map(fn (Municipality $municipality) => [
                    'id' => $municipality->id,
                    'name' => $municipality->name,
                    'state' => $municipality->state,
                    'population' => $municipality->population,
                ]),
        ]);
    }
}
