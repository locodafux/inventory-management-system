<?php

namespace App\Http\Controllers;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Customer;
use App\Models\InventoryMovement;
use App\Models\InventoryStock;
use App\Models\Product;
use App\Models\Supplier;
use App\Models\Warehouse;
use App\Support\WarehouseAccess;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $warehouseIds = WarehouseAccess::ids($request->user());
        $categoryId = $request->integer('category_id');
        $brandId = $request->integer('brand_id');
        $warehouseId = $request->integer('warehouse_id');
        $effectiveWarehouseIds = $warehouseId && in_array($warehouseId, $warehouseIds, true)
            ? [$warehouseId]
            : $warehouseIds;

        $productQuery = Product::query()
            ->when($categoryId, fn ($query) => $query->where('category_id', $categoryId))
            ->when($brandId, fn ($query) => $query->where('brand_id', $brandId));

        $stockQuery = InventoryStock::query()
            ->whereIn('warehouse_id', $effectiveWarehouseIds)
            ->when($categoryId, fn ($query) => $query->whereHas('product', fn ($q) => $q->where('category_id', $categoryId)))
            ->when($brandId, fn ($query) => $query->whereHas('product', fn ($q) => $q->where('brand_id', $brandId)));

        $lowStockQuery = (clone $stockQuery)->whereHas('product', function ($query) {
            $query->whereColumn('inventory_stocks.quantity_on_hand', '<=', 'products.reorder_point')
                ->where('inventory_stocks.quantity_on_hand', '>', 0);
        });

        $outOfStockQuery = (clone $stockQuery)->where('quantity_on_hand', '<=', 0);

        return Inertia::render('Dashboard', [
            'stats' => [
                'total_products' => (clone $productQuery)->count(),
                'active_products' => (clone $productQuery)->where('status', 'active')->count(),
                'total_skus' => (clone $productQuery)->count(),
                'total_categories' => Category::query()->count(),
                'total_brands' => Brand::query()->count(),
                'total_warehouses' => Warehouse::query()->count(),
                'total_suppliers' => Supplier::query()->count(),
                'total_customers' => Customer::query()->count(),
                'total_stock_quantity' => (clone $stockQuery)->sum('quantity_on_hand'),
                'total_stock_value' => (clone $stockQuery)->get()->sum(fn ($stock) => $stock->quantity_on_hand * ($stock->average_cost ?? $stock->product?->cost_price ?? 0)),
                'low_stock_items' => $lowStockQuery->count(),
                'out_of_stock_items' => $outOfStockQuery->count(),
            ],
            'recentMovements' => InventoryMovement::query()
                ->with(['product', 'warehouse', 'performer'])
                ->whereIn('warehouse_id', $effectiveWarehouseIds)
                ->latest('moved_at')
                ->take(10)
                ->get(),
            'lowStockProducts' => $lowStockQuery->with('product')->latest()->take(10)->get(),
            'outOfStockProducts' => $outOfStockQuery->with('product')->latest()->take(10)->get(),
            'recentProducts' => $productQuery->latest()->take(10)->get(),
            'filters' => $request->only(['warehouse_id', 'category_id', 'brand_id']),
            'warehouses' => Warehouse::query()->whereIn('id', $warehouseIds)->orderBy('name')->get(['id', 'name']),
            'categories' => Category::query()->orderBy('name')->get(['id', 'name']),
            'brands' => Brand::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }
}
