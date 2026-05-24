<?php

use App\Http\Controllers\Public\AlertController;
use App\Http\Controllers\Public\DashboardController;
use App\Http\Controllers\Public\LandingPageController;
use App\Http\Controllers\Public\MunicipalityController;
use App\Http\Controllers\Public\SupplierController;
use Illuminate\Support\Facades\Route;

Route::get('/', LandingPageController::class)->name('home');
Route::get('/dashboard', DashboardController::class)->name('dashboard');
Route::get('/municipios', [MunicipalityController::class, 'index'])->name('municipalities.index');
Route::get('/municipios/{municipality}', [MunicipalityController::class, 'show'])->name('municipalities.show');
Route::get('/fornecedores', [SupplierController::class, 'index'])->name('suppliers.index');
Route::get('/fornecedores/{supplier}', [SupplierController::class, 'show'])->name('suppliers.show');
Route::get('/alertas', [AlertController::class, 'index'])->name('alerts.index');

require __DIR__.'/settings.php';
