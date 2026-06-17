<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreWarehouseRequest;
use App\Http\Requests\UpdateWarehouseRequest;
use App\Models\Warehouse;
use App\Services\AuditLogService;
use App\Support\WarehouseAccess;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class WarehouseController extends Controller
{
    public function __construct(private AuditLogService $auditLog) {}

    public function index(Request $request): Response
    {
        $query = Warehouse::query()->withCount('stocks');

        $query->when($request->string('search')->toString(), function ($builder, $search) {
            $builder->where('name', 'like', "%{$search}%")
                ->orWhere('code', 'like', "%{$search}%");
        });

        $query->when($request->string('status')->toString(), function ($builder, $status) {
            $builder->where('status', $status);
        });

        return Inertia::render('Warehouses/Index', [
            'warehouses' => $query->latest()->paginate(10)->withQueryString(),
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Warehouses/Form', ['warehouse' => null]);
    }

    public function store(StoreWarehouseRequest $request): RedirectResponse
    {
        $warehouse = Warehouse::create($request->validated());
        $this->auditLog->log('created', 'warehouses', $warehouse, [], $warehouse->toArray(), $request);

        return redirect()->route('warehouses.index')->with('success', 'Warehouse created successfully.');
    }

    public function show(Warehouse $warehouse, Request $request): Response
    {
        abort_unless(in_array($warehouse->id, WarehouseAccess::ids($request->user()), true), 403);

        return Inertia::render('Warehouses/Show', [
            'warehouse' => $warehouse,
            'inventory' => $warehouse->stocks()
                ->with(['product.category', 'product.brand'])
                ->paginate(10)
                ->withQueryString(),
        ]);
    }

    public function edit(Warehouse $warehouse): Response
    {
        return Inertia::render('Warehouses/Form', ['warehouse' => $warehouse]);
    }

    public function update(UpdateWarehouseRequest $request, Warehouse $warehouse): RedirectResponse
    {
        $old = $warehouse->toArray();
        $warehouse->update($request->validated());
        $this->auditLog->log('updated', 'warehouses', $warehouse, $old, $warehouse->fresh()->toArray(), $request);

        return redirect()->route('warehouses.index')->with('success', 'Warehouse updated successfully.');
    }

    public function destroy(Request $request, Warehouse $warehouse): RedirectResponse
    {
        $old = $warehouse->toArray();
        $warehouse->update(['status' => 'inactive']);
        $this->auditLog->log('deactivated', 'warehouses', $warehouse, $old, $warehouse->fresh()->toArray(), $request);

        return redirect()->route('warehouses.index')->with('success', 'Warehouse deactivated successfully.');
    }
}
