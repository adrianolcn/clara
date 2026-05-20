<?php

namespace App\Http\Controllers\Api;

use App\Application\Dashboard\DashboardService;
use App\Domain\Municipality\Models\Municipality;
use App\Http\Controllers\Controller;
use App\Http\Requests\Filters\DashboardFilterRequest;
use App\Http\Resources\DashboardSummaryResource;
use App\Http\Resources\SupplierRankingResource;
use App\Http\Resources\TransparencyAlertResource;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\JsonResponse;

class DashboardApiController extends Controller
{
    public function summary(DashboardFilterRequest $request, DashboardService $dashboardService): DashboardSummaryResource
    {
        return new DashboardSummaryResource($dashboardService->summary($this->municipality($request)));
    }

    public function expensesByCategory(DashboardFilterRequest $request, DashboardService $dashboardService): JsonResponse
    {
        return response()->json([
            'data' => $dashboardService->expensesByCategory($this->municipality($request)),
        ]);
    }

    public function supplierRanking(DashboardFilterRequest $request, DashboardService $dashboardService): AnonymousResourceCollection
    {
        return SupplierRankingResource::collection($dashboardService->supplierRanking($this->municipality($request)));
    }

    public function recentAlerts(DashboardFilterRequest $request, DashboardService $dashboardService): AnonymousResourceCollection
    {
        return TransparencyAlertResource::collection($dashboardService->recentAlerts($this->municipality($request)));
    }

    private function municipality(DashboardFilterRequest $request): ?Municipality
    {
        return Municipality::query()->find($request->integer('municipality_id'));
    }
}
