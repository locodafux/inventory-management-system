<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreSupplierRequest;
use App\Http\Requests\UpdateSupplierRequest;
use App\Models\Supplier;
use App\Services\AuditLogService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SupplierController extends Controller
{
    public function __construct(private AuditLogService $auditLog) {}

    public function index(Request $request): Response
    {
        $query = Supplier::query()->withCount('products');

        $query->when($request->string('search')->toString(), function ($builder, $search) {
            $builder->where('name', 'like', "%{$search}%")
                ->orWhere('code', 'like', "%{$search}%");
        });

        $query->when($request->string('status')->toString(), function ($builder, $status) {
            $builder->where('status', $status);
        });

        return Inertia::render('Suppliers/Index', [
            'suppliers' => $query->latest()->paginate(10)->withQueryString(),
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Suppliers/Form', ['supplier' => null]);
    }

    public function store(StoreSupplierRequest $request): RedirectResponse
    {
        $supplier = Supplier::create($request->validated());
        $this->auditLog->log('created', 'suppliers', $supplier, [], $supplier->toArray(), $request);

        return redirect()->route('suppliers.index')->with('success', 'Supplier created successfully.');
    }

    public function show(Supplier $supplier): Response
    {
        return Inertia::render('Suppliers/Show', [
            'supplier' => $supplier->loadCount('products')->load('products'),
        ]);
    }

    public function edit(Supplier $supplier): Response
    {
        return Inertia::render('Suppliers/Form', ['supplier' => $supplier]);
    }

    public function update(UpdateSupplierRequest $request, Supplier $supplier): RedirectResponse
    {
        $old = $supplier->toArray();
        $supplier->update($request->validated());
        $this->auditLog->log('updated', 'suppliers', $supplier, $old, $supplier->fresh()->toArray(), $request);

        return redirect()->route('suppliers.index')->with('success', 'Supplier updated successfully.');
    }

    public function destroy(Request $request, Supplier $supplier): RedirectResponse
    {
        $old = $supplier->toArray();
        $supplier->update(['status' => 'inactive']);
        $this->auditLog->log('deactivated', 'suppliers', $supplier, $old, $supplier->fresh()->toArray(), $request);

        return redirect()->route('suppliers.index')->with('success', 'Supplier deactivated successfully.');
    }
}
