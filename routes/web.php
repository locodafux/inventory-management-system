<?php

use App\Http\Controllers\AuditLogController;
use App\Http\Controllers\BrandController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\InventoryController;
use App\Http\Controllers\InventoryMovementController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\SettingController;
use App\Http\Controllers\StockAdjustmentController;
use App\Http\Controllers\SupplierController;
use App\Http\Controllers\UnitController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\WarehouseController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return redirect()->route('dashboard');
});

Route::middleware(['auth', 'active-user'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])
        ->middleware('permission:view_dashboard')
        ->name('dashboard');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::resource('categories', CategoryController::class)->middleware([
        'index' => 'permission:view_categories',
        'show' => 'permission:view_categories',
        'create' => 'permission:manage_categories',
        'store' => 'permission:manage_categories',
        'edit' => 'permission:manage_categories',
        'update' => 'permission:manage_categories',
        'destroy' => 'permission:manage_categories',
    ]);
    Route::resource('brands', BrandController::class)->middleware([
        'index' => 'permission:view_brands',
        'show' => 'permission:view_brands',
        'create' => 'permission:manage_brands',
        'store' => 'permission:manage_brands',
        'edit' => 'permission:manage_brands',
        'update' => 'permission:manage_brands',
        'destroy' => 'permission:manage_brands',
    ]);
    Route::resource('units', UnitController::class)->middleware([
        'index' => 'permission:view_units',
        'show' => 'permission:view_units',
        'create' => 'permission:manage_units',
        'store' => 'permission:manage_units',
        'edit' => 'permission:manage_units',
        'update' => 'permission:manage_units',
        'destroy' => 'permission:manage_units',
    ]);
    Route::resource('warehouses', WarehouseController::class)->middleware([
        'index' => 'permission:view_warehouses',
        'show' => 'permission:view_warehouses',
        'create' => 'permission:manage_warehouses',
        'store' => 'permission:manage_warehouses',
        'edit' => 'permission:manage_warehouses',
        'update' => 'permission:manage_warehouses',
        'destroy' => 'permission:manage_warehouses',
    ]);
    Route::resource('suppliers', SupplierController::class)->middleware([
        'index' => 'permission:view_suppliers',
        'show' => 'permission:view_suppliers',
        'create' => 'permission:manage_suppliers',
        'store' => 'permission:manage_suppliers',
        'edit' => 'permission:manage_suppliers',
        'update' => 'permission:manage_suppliers',
        'destroy' => 'permission:manage_suppliers',
    ]);
    Route::resource('customers', CustomerController::class)->middleware([
        'index' => 'permission:view_customers',
        'show' => 'permission:view_customers',
        'create' => 'permission:manage_customers',
        'store' => 'permission:manage_customers',
        'edit' => 'permission:manage_customers',
        'update' => 'permission:manage_customers',
        'destroy' => 'permission:manage_customers',
    ]);
    Route::resource('products', ProductController::class)->middleware([
        'index' => 'permission:view_products',
        'show' => 'permission:view_products',
        'create' => 'permission:create_products',
        'store' => 'permission:create_products',
        'edit' => 'permission:update_products',
        'update' => 'permission:update_products',
        'destroy' => 'permission:deactivate_products',
    ]);
    Route::resource('users', UserController::class)->except(['show'])->middleware([
        'index' => 'permission:view_users',
        'create' => 'permission:create_users',
        'store' => 'permission:create_users',
        'edit' => 'permission:update_users',
        'update' => 'permission:update_users',
        'destroy' => 'permission:deactivate_users',
    ]);
    Route::resource('stock-adjustments', StockAdjustmentController::class)->middleware('permission:adjust_inventory');

    Route::get('/inventory', [InventoryController::class, 'index'])
        ->middleware('permission:view_inventory')
        ->name('inventory.index');
    Route::get('/movement-history', [InventoryMovementController::class, 'index'])
        ->middleware('permission:view_inventory_movements')
        ->name('inventory-movements.index');
    Route::get('/audit-logs', [AuditLogController::class, 'index'])
        ->middleware('permission:view_audit_logs')
        ->name('audit-logs.index');
    Route::get('/settings', [SettingController::class, 'edit'])
        ->middleware('permission:manage_settings')
        ->name('settings.edit');
    Route::put('/settings', [SettingController::class, 'update'])
        ->middleware('permission:manage_settings')
        ->name('settings.update');
});

require __DIR__.'/auth.php';
