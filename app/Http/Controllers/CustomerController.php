<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCustomerRequest;
use App\Http\Requests\UpdateCustomerRequest;
use App\Models\Customer;
use App\Services\AuditLogService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CustomerController extends Controller
{
    public function __construct(private AuditLogService $auditLog) {}

    public function index(Request $request): Response
    {
        $query = Customer::query();

        $query->when($request->string('search')->toString(), function ($builder, $search) {
            $builder->where('name', 'like', "%{$search}%")
                ->orWhere('code', 'like', "%{$search}%");
        });

        $query->when($request->string('status')->toString(), function ($builder, $status) {
            $builder->where('status', $status);
        });

        return Inertia::render('Customers/Index', [
            'customers' => $query->latest()->paginate(10)->withQueryString(),
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Customers/Form', ['customer' => null]);
    }

    public function store(StoreCustomerRequest $request): RedirectResponse
    {
        $customer = Customer::create($request->validated());
        $this->auditLog->log('created', 'customers', $customer, [], $customer->toArray(), $request);

        return redirect()->route('customers.index')->with('success', 'Customer created successfully.');
    }

    public function show(Customer $customer): Response
    {
        return Inertia::render('Customers/Show', ['customer' => $customer]);
    }

    public function edit(Customer $customer): Response
    {
        return Inertia::render('Customers/Form', ['customer' => $customer]);
    }

    public function update(UpdateCustomerRequest $request, Customer $customer): RedirectResponse
    {
        $old = $customer->toArray();
        $customer->update($request->validated());
        $this->auditLog->log('updated', 'customers', $customer, $old, $customer->fresh()->toArray(), $request);

        return redirect()->route('customers.index')->with('success', 'Customer updated successfully.');
    }

    public function destroy(Request $request, Customer $customer): RedirectResponse
    {
        $old = $customer->toArray();
        $customer->update(['status' => 'inactive']);
        $this->auditLog->log('deactivated', 'customers', $customer, $old, $customer->fresh()->toArray(), $request);

        return redirect()->route('customers.index')->with('success', 'Customer deactivated successfully.');
    }
}
