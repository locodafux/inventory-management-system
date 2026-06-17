<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreUnitRequest;
use App\Http\Requests\UpdateUnitRequest;
use App\Models\Unit;
use App\Services\AuditLogService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class UnitController extends Controller
{
    public function __construct(private AuditLogService $auditLog) {}

    public function index(Request $request): Response
    {
        $query = Unit::query()->withCount('products');

        $query->when($request->string('search')->toString(), function ($builder, $search) {
            $builder->where('name', 'like', "%{$search}%")
                ->orWhere('abbreviation', 'like', "%{$search}%");
        });

        $query->when($request->string('status')->toString(), function ($builder, $status) {
            $builder->where('status', $status);
        });

        return Inertia::render('Units/Index', [
            'units' => $query->latest()->paginate(10)->withQueryString(),
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Units/Form', ['unit' => null]);
    }

    public function store(StoreUnitRequest $request): RedirectResponse
    {
        $unit = Unit::create($request->validated());
        $this->auditLog->log('created', 'units', $unit, [], $unit->toArray(), $request);

        return redirect()->route('units.index')->with('success', 'Unit created successfully.');
    }

    public function show(Unit $unit): Response
    {
        return Inertia::render('Units/Show', [
            'unit' => $unit->loadCount('products'),
        ]);
    }

    public function edit(Unit $unit): Response
    {
        return Inertia::render('Units/Form', ['unit' => $unit]);
    }

    public function update(UpdateUnitRequest $request, Unit $unit): RedirectResponse
    {
        $old = $unit->toArray();
        $unit->update($request->validated());
        $this->auditLog->log('updated', 'units', $unit, $old, $unit->fresh()->toArray(), $request);

        return redirect()->route('units.index')->with('success', 'Unit updated successfully.');
    }

    public function destroy(Request $request, Unit $unit): RedirectResponse
    {
        $old = $unit->toArray();
        $unit->update(['status' => 'inactive']);
        $this->auditLog->log('deactivated', 'units', $unit, $old, $unit->fresh()->toArray(), $request);

        return redirect()->route('units.index')->with('success', 'Unit deactivated successfully.');
    }
}
