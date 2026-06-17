<?php

namespace App\Http\Controllers;

use App\Actions\Inventory\PostStockAdjustmentAction;
use App\Enums\StockAdjustmentStatus;
use App\Enums\StockAdjustmentType;
use App\Http\Requests\StoreStockAdjustmentRequest;
use App\Http\Requests\UpdateStockAdjustmentRequest;
use App\Models\Product;
use App\Models\StockAdjustment;
use App\Models\Warehouse;
use App\Services\AuditLogService;
use App\Support\WarehouseAccess;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StockAdjustmentController extends Controller
{
    public function __construct(
        private PostStockAdjustmentAction $postStockAdjustment,
        private AuditLogService $auditLog,
    ) {}

    public function index(Request $request): Response
    {
        $warehouseIds = WarehouseAccess::ids($request->user());
        $selectedWarehouseId = $request->integer('warehouse_id');
        $effectiveWarehouseIds = $selectedWarehouseId && in_array($selectedWarehouseId, $warehouseIds, true)
            ? [$selectedWarehouseId]
            : $warehouseIds;
        $query = StockAdjustment::query()->with(['warehouse', 'product', 'creator', 'poster']);

        $query->whereIn('warehouse_id', $effectiveWarehouseIds);
        $query->when($request->string('status')->toString(), fn ($builder, $status) => $builder->where('status', $status));
        $query->when($request->string('type')->toString(), fn ($builder, $type) => $builder->where('type', $type));

        return Inertia::render('StockAdjustments/Index', [
            'adjustments' => $query->latest()->paginate(15)->withQueryString(),
            'filters' => $request->only(['warehouse_id', 'status', 'type']),
            'warehouses' => Warehouse::query()->whereIn('id', $warehouseIds)->orderBy('name')->get(['id', 'name']),
            'adjustmentTypes' => collect(StockAdjustmentType::cases())->map(fn ($type) => ['value' => $type->value, 'label' => $type->label()]),
        ]);
    }

    public function create(Request $request): Response
    {
        $warehouseIds = WarehouseAccess::ids($request->user());

        return Inertia::render('StockAdjustments/Form', [
            'adjustment' => null,
            'warehouses' => Warehouse::query()->whereIn('id', $warehouseIds)->where('status', 'active')->orderBy('name')->get(['id', 'name']),
            'products' => Product::query()->where('status', 'active')->orderBy('name')->get(['id', 'name', 'sku']),
            'adjustmentTypes' => collect(StockAdjustmentType::cases())->map(fn ($type) => ['value' => $type->value, 'label' => $type->label(), 'direction' => $type->direction()]),
        ]);
    }

    public function store(StoreStockAdjustmentRequest $request): RedirectResponse
    {
        $type = StockAdjustmentType::from($request->string('type')->toString());
        $shouldPost = $request->string('status')->toString() === StockAdjustmentStatus::Posted->value;

        $adjustment = StockAdjustment::create([
            ...$request->validated(),
            'number' => 'ADJ-'.now()->format('YmdHis'),
            'direction' => $type->direction(),
            'created_by' => $request->user()->id,
            'status' => StockAdjustmentStatus::Draft,
        ]);

        $this->auditLog->log('created', 'stock_adjustments', $adjustment, [], $adjustment->toArray(), $request);

        if ($shouldPost) {
            $adjustment = $this->postStockAdjustment->handle($adjustment, $request->user());
            $this->auditLog->log('posted', 'stock_adjustments', $adjustment, [], $adjustment->toArray(), $request);
        }

        return redirect()->route('stock-adjustments.index')->with('success', 'Stock adjustment saved successfully.');
    }

    public function show(StockAdjustment $stockAdjustment): Response
    {
        abort_unless(in_array($stockAdjustment->warehouse_id, WarehouseAccess::ids(request()->user()), true), 403);

        return Inertia::render('StockAdjustments/Show', [
            'adjustment' => $stockAdjustment->load(['warehouse', 'product', 'creator', 'poster']),
        ]);
    }

    public function edit(StockAdjustment $stockAdjustment, Request $request): Response
    {
        abort_if($stockAdjustment->status === StockAdjustmentStatus::Posted, 403);
        abort_unless(in_array($stockAdjustment->warehouse_id, WarehouseAccess::ids($request->user()), true), 403);

        $warehouseIds = WarehouseAccess::ids($request->user());

        return Inertia::render('StockAdjustments/Form', [
            'adjustment' => $stockAdjustment,
            'warehouses' => Warehouse::query()->whereIn('id', $warehouseIds)->where('status', 'active')->orderBy('name')->get(['id', 'name']),
            'products' => Product::query()->where('status', 'active')->orderBy('name')->get(['id', 'name', 'sku']),
            'adjustmentTypes' => collect(StockAdjustmentType::cases())->map(fn ($type) => ['value' => $type->value, 'label' => $type->label(), 'direction' => $type->direction()]),
        ]);
    }

    public function update(UpdateStockAdjustmentRequest $request, StockAdjustment $stockAdjustment): RedirectResponse
    {
        abort_if($stockAdjustment->status === StockAdjustmentStatus::Posted, 403);
        abort_unless(in_array($stockAdjustment->warehouse_id, WarehouseAccess::ids($request->user()), true), 403);

        $old = $stockAdjustment->toArray();
        $type = StockAdjustmentType::from($request->string('type')->toString());
        $shouldPost = $request->string('status')->toString() === StockAdjustmentStatus::Posted->value;

        $stockAdjustment->update([
            ...$request->validated(),
            'direction' => $type->direction(),
            'status' => StockAdjustmentStatus::Draft,
        ]);

        $this->auditLog->log('updated', 'stock_adjustments', $stockAdjustment, $old, $stockAdjustment->fresh()->toArray(), $request);

        if ($shouldPost) {
            $stockAdjustment = $this->postStockAdjustment->handle($stockAdjustment, $request->user());
            $this->auditLog->log('posted', 'stock_adjustments', $stockAdjustment, [], $stockAdjustment->toArray(), $request);
        }

        return redirect()->route('stock-adjustments.index')->with('success', 'Stock adjustment updated successfully.');
    }

    public function destroy(Request $request, StockAdjustment $stockAdjustment): RedirectResponse
    {
        abort_if($stockAdjustment->status === StockAdjustmentStatus::Posted, 403);
        abort_unless(in_array($stockAdjustment->warehouse_id, WarehouseAccess::ids($request->user()), true), 403);

        $old = $stockAdjustment->toArray();
        $stockAdjustment->update(['status' => StockAdjustmentStatus::Cancelled]);
        $this->auditLog->log('cancelled', 'stock_adjustments', $stockAdjustment, $old, $stockAdjustment->fresh()->toArray(), $request);

        return redirect()->route('stock-adjustments.index')->with('success', 'Stock adjustment cancelled successfully.');
    }
}
