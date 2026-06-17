<?php

namespace App\Http\Controllers;

use App\Models\Brand;
use App\Models\Category;
use App\Models\InventoryStock;
use App\Models\Warehouse;
use App\Support\WarehouseAccess;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class InventoryController extends Controller
{
    public function index(Request $request): Response
    {
        $warehouseIds = WarehouseAccess::ids($request->user());
        $selectedWarehouseId = $request->integer('warehouse_id');
        $effectiveWarehouseIds = $selectedWarehouseId && in_array($selectedWarehouseId, $warehouseIds, true)
            ? [$selectedWarehouseId]
            : $warehouseIds;
        $query = InventoryStock::query()->with(['product.category', 'product.brand', 'warehouse']);

        $query->whereIn('warehouse_id', $effectiveWarehouseIds);

        $query->when($request->string('search')->toString(), function ($builder, $search) {
            $builder->whereHas('product', function ($query) use ($search) {
                $query->where('name', 'like', "%{$search}%")
                    ->orWhere('sku', 'like', "%{$search}%");
            });
        });

        $query->when($request->integer('category_id'), fn ($builder, $categoryId) => $builder->whereHas('product', fn ($q) => $q->where('category_id', $categoryId)));
        $query->when($request->integer('brand_id'), fn ($builder, $brandId) => $builder->whereHas('product', fn ($q) => $q->where('brand_id', $brandId)));
        $query->when($request->string('stock_status')->toString(), function ($builder, $status) {
            if ($status === 'out_of_stock') {
                $builder->where('quantity_on_hand', '<=', 0);
            }

            if ($status === 'low_stock') {
                $builder->where('quantity_on_hand', '>', 0)
                    ->whereHas('product', fn ($q) => $q->whereColumn('inventory_stocks.quantity_on_hand', '<=', 'products.reorder_point'));
            }

            if ($status === 'in_stock') {
                $builder->whereHas('product', fn ($q) => $q->whereColumn('inventory_stocks.quantity_on_hand', '>', 'products.reorder_point'));
            }
        });

        return Inertia::render('Inventory/Index', [
            'inventory' => $query->latest('last_movement_at')->paginate(15)->withQueryString(),
            'filters' => $request->only(['search', 'warehouse_id', 'category_id', 'brand_id', 'stock_status']),
            'warehouses' => Warehouse::query()->whereIn('id', $warehouseIds)->orderBy('name')->get(['id', 'name']),
            'categories' => Category::query()->orderBy('name')->get(['id', 'name']),
            'brands' => Brand::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }
}
