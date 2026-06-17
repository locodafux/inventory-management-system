<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProductRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\Supplier;
use App\Models\Unit;
use App\Services\AuditLogService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function __construct(private AuditLogService $auditLog) {}

    public function index(Request $request): Response
    {
        $query = Product::query()
            ->with(['category', 'brand', 'unit'])
            ->withCount('stocks')
            ->withSum('stocks as total_stock_quantity', 'quantity_on_hand');

        $query->when($request->string('search')->toString(), function ($builder, $search) {
            $builder->where(function ($query) use ($search) {
                $query->where('name', 'like', "%{$search}%")
                    ->orWhere('sku', 'like', "%{$search}%")
                    ->orWhere('barcode', 'like', "%{$search}%");
            });
        });

        $query->when($request->integer('category_id'), fn ($builder, $categoryId) => $builder->where('category_id', $categoryId));
        $query->when($request->integer('brand_id'), fn ($builder, $brandId) => $builder->where('brand_id', $brandId));
        $query->when($request->string('status')->toString(), fn ($builder, $status) => $builder->where('status', $status));
        $query->when($request->string('sort')->toString(), function ($builder, $sort) {
            match ($sort) {
                'name' => $builder->orderBy('name'),
                'sku' => $builder->orderBy('sku'),
                'status' => $builder->orderBy('status'),
                'created_at' => $builder->orderBy('created_at', 'desc'),
                'category' => $builder->join('categories', 'categories.id', '=', 'products.category_id')
                    ->orderBy('categories.name')
                    ->select('products.*'),
                default => $builder->latest(),
            };
        }, fn ($builder) => $builder->latest());

        return Inertia::render('Products/Index', [
            'products' => $query->paginate(10)->withQueryString(),
            'filters' => $request->only(['search', 'category_id', 'brand_id', 'status', 'sort']),
            'categories' => Category::query()->orderBy('name')->get(['id', 'name']),
            'brands' => Brand::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Products/Form', [
            'product' => null,
            'categories' => Category::query()->where('status', 'active')->orderBy('name')->get(['id', 'name']),
            'brands' => Brand::query()->where('status', 'active')->orderBy('name')->get(['id', 'name']),
            'units' => Unit::query()->where('status', 'active')->orderBy('name')->get(['id', 'name', 'abbreviation']),
            'suppliers' => Supplier::query()->where('status', 'active')->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(StoreProductRequest $request): RedirectResponse
    {
        $product = Product::create($request->validated());
        $this->auditLog->log('created', 'products', $product, [], $product->toArray(), $request);

        return redirect()->route('products.show', $product)->with('success', 'Product created successfully.');
    }

    public function show(Product $product): Response
    {
        return Inertia::render('Products/Show', [
            'product' => $product->load(['category', 'brand', 'unit', 'supplier', 'stocks.warehouse'])
                ->loadSum('stocks as total_stock_quantity', 'quantity_on_hand'),
            'movements' => $product->movements()->with(['warehouse', 'performer'])->latest('moved_at')->take(10)->get(),
        ]);
    }

    public function edit(Product $product): Response
    {
        return Inertia::render('Products/Form', [
            'product' => $product,
            'categories' => Category::query()->where('status', 'active')->orderBy('name')->get(['id', 'name']),
            'brands' => Brand::query()->where('status', 'active')->orderBy('name')->get(['id', 'name']),
            'units' => Unit::query()->where('status', 'active')->orderBy('name')->get(['id', 'name', 'abbreviation']),
            'suppliers' => Supplier::query()->where('status', 'active')->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function update(UpdateProductRequest $request, Product $product): RedirectResponse
    {
        $old = $product->toArray();
        $product->update($request->validated());
        $this->auditLog->log('updated', 'products', $product, $old, $product->fresh()->toArray(), $request);

        return redirect()->route('products.show', $product)->with('success', 'Product updated successfully.');
    }

    public function destroy(Request $request, Product $product): RedirectResponse
    {
        $old = $product->toArray();
        $product->update(['status' => 'inactive']);
        $this->auditLog->log('deactivated', 'products', $product, $old, $product->fresh()->toArray(), $request);

        return redirect()->route('products.index')->with('success', 'Product deactivated successfully.');
    }
}
