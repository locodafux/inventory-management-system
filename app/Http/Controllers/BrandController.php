<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBrandRequest;
use App\Http\Requests\UpdateBrandRequest;
use App\Models\Brand;
use App\Services\AuditLogService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class BrandController extends Controller
{
    public function __construct(private AuditLogService $auditLog) {}

    public function index(Request $request): Response
    {
        $query = Brand::query()->withCount('products');

        $query->when($request->string('search')->toString(), function ($builder, $search) {
            $builder->where('name', 'like', "%{$search}%");
        });

        $query->when($request->string('status')->toString(), function ($builder, $status) {
            $builder->where('status', $status);
        });

        return Inertia::render('Brands/Index', [
            'brands' => $query->latest()->paginate(10)->withQueryString(),
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Brands/Form', ['brand' => null]);
    }

    public function store(StoreBrandRequest $request): RedirectResponse
    {
        $brand = Brand::create($request->validated());
        $this->auditLog->log('created', 'brands', $brand, [], $brand->toArray(), $request);

        return redirect()->route('brands.index')->with('success', 'Brand created successfully.');
    }

    public function show(Brand $brand): Response
    {
        return Inertia::render('Brands/Show', [
            'brand' => $brand->loadCount('products'),
        ]);
    }

    public function edit(Brand $brand): Response
    {
        return Inertia::render('Brands/Form', ['brand' => $brand]);
    }

    public function update(UpdateBrandRequest $request, Brand $brand): RedirectResponse
    {
        $old = $brand->toArray();
        $brand->update($request->validated());
        $this->auditLog->log('updated', 'brands', $brand, $old, $brand->fresh()->toArray(), $request);

        return redirect()->route('brands.index')->with('success', 'Brand updated successfully.');
    }

    public function destroy(Request $request, Brand $brand): RedirectResponse
    {
        $old = $brand->toArray();
        $brand->update(['status' => 'inactive']);
        $this->auditLog->log('deactivated', 'brands', $brand, $old, $brand->fresh()->toArray(), $request);

        return redirect()->route('brands.index')->with('success', 'Brand deactivated successfully.');
    }
}
