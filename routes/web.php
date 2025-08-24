<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\OrganizationController;
use App\Http\Controllers\TransactionController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

Route::get('/', function () {
    return Inertia::render('welcome', [
        'auth' => auth()->check() ? ['user' => auth()->user()] : null,
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    // Transactions
    Route::resource('transactions', TransactionController::class);
    
    // Organization Profile
    Route::controller(OrganizationController::class)->group(function () {
        Route::get('/organization', 'index')->name('organization.index');
        Route::get('/organization/create', 'create')->name('organization.create');
        Route::post('/organization', 'store')->name('organization.store');
    });
    
    // Reports (placeholder for now)
    Route::get('/reports', function () {
        return Inertia::render('reports/index');
    })->name('reports.index');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';