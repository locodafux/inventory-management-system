<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCategoryRequest;
use App\Http\Requests\UpdateCategoryRequest;
use App\Models\Category;
use App\Services\AuditLogService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function __construct(private AuditLogService $auditLog) {}

    public function index(Request $request): Response
    {
        $query = Category::query()->with('parent')->withCount('products');

        $query->when($request->string('search')->toString(), function ($builder, $search) {
            $builder->where('name', 'like', "%{$search}%");
        });

        $query->when($request->string('status')->toString(), function ($builder, $status) {
            $builder->where('status', $status);
        });

        return Inertia::render('Categories/Index', [
            'categories' => $query->latest()->paginate(10)->withQueryString(),
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Categories/Form', [
            'category' => null,
            'parentCategories' => Category::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(StoreCategoryRequest $request): RedirectResponse
    {
        $category = Category::create($request->validated());
        $this->auditLog->log('created', 'categories', $category, [], $category->toArray(), $request);

        return redirect()->route('categories.index')->with('success', 'Category created successfully.');
    }

    public function show(Category $category): Response
    {
        return Inertia::render('Categories/Show', [
            'category' => $category->load('parent')->loadCount('products'),
        ]);
    }

    public function edit(Category $category): Response
    {
        return Inertia::render('Categories/Form', [
            'category' => $category,
            'parentCategories' => Category::query()
                ->whereKeyNot($category->id)
                ->orderBy('name')
                ->get(['id', 'name']),
        ]);
    }

    public function update(UpdateCategoryRequest $request, Category $category): RedirectResponse
    {
        $old = $category->toArray();
        $category->update($request->validated());
        $this->auditLog->log('updated', 'categories', $category, $old, $category->fresh()->toArray(), $request);

        return redirect()->route('categories.index')->with('success', 'Category updated successfully.');
    }

    public function destroy(Request $request, Category $category): RedirectResponse
    {
        $old = $category->toArray();
        $category->update(['status' => 'inactive']);
        $this->auditLog->log('deactivated', 'categories', $category, $old, $category->fresh()->toArray(), $request);

        return redirect()->route('categories.index')->with('success', 'Category deactivated successfully.');
    }
}
