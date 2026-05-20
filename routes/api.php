<?php

use App\Http\Controllers\Api\DashboardApiController;
use Illuminate\Support\Facades\Route;

Route::prefix('dashboard')->group(function () {
    Route::get('summary', [DashboardApiController::class, 'summary'])->name('api.dashboard.summary');
    Route::get('expenses-by-category', [DashboardApiController::class, 'expensesByCategory'])->name('api.dashboard.expenses-by-category');
    Route::get('supplier-ranking', [DashboardApiController::class, 'supplierRanking'])->name('api.dashboard.supplier-ranking');
    Route::get('recent-alerts', [DashboardApiController::class, 'recentAlerts'])->name('api.dashboard.recent-alerts');
});
