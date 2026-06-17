<?php

namespace App\Http\Controllers;

use App\Models\InventoryMovement;
use App\Models\Product;
use App\Models\User;
use App\Models\Warehouse;
use App\Support\WarehouseAccess;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class InventoryMovementController extends Controller
{
    public function index(Request $request): Response
    {
        $warehouseIds = WarehouseAccess::ids($request->user());
        $selectedWarehouseId = $request->integer('warehouse_id');
        $effectiveWarehouseIds = $selectedWarehouseId && in_array($selectedWarehouseId, $warehouseIds, true)
            ? [$selectedWarehouseId]
            : $warehouseIds;
        $query = InventoryMovement::query()->with(['product', 'warehouse', 'performer']);

        $query->whereIn('warehouse_id', $effectiveWarehouseIds);
        $query->when($request->integer('product_id'), fn ($builder, $productId) => $builder->where('product_id', $productId));
        $query->when($request->string('type')->toString(), fn ($builder, $type) => $builder->where('type', $type));
        $query->when($request->integer('user_id'), fn ($builder, $userId) => $builder->where('performed_by', $userId));
        $query->when($request->date('date_from'), fn ($builder, $dateFrom) => $builder->whereDate('moved_at', '>=', $dateFrom));
        $query->when($request->date('date_to'), fn ($builder, $dateTo) => $builder->whereDate('moved_at', '<=', $dateTo));
        $query->when($request->string('sku')->toString(), fn ($builder, $sku) => $builder->whereHas('product', fn ($q) => $q->where('sku', 'like', "%{$sku}%")));

        return Inertia::render('InventoryMovements/Index', [
            'movements' => $query->latest('moved_at')->paginate(15)->withQueryString(),
            'filters' => $request->only(['warehouse_id', 'product_id', 'type', 'user_id', 'date_from', 'date_to', 'sku']),
            'products' => Product::query()->orderBy('name')->get(['id', 'name', 'sku']),
            'warehouses' => Warehouse::query()->whereIn('id', $warehouseIds)->orderBy('name')->get(['id', 'name']),
            'users' => User::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }
}
