<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use App\Models\User;
use App\Models\Warehouse;
use App\Services\AuditLogService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function __construct(private AuditLogService $auditLog) {}

    public function index(Request $request): Response
    {
        $query = User::query()->with(['roles', 'warehouses']);

        $query->when($request->string('search')->toString(), function ($builder, $search) {
            $builder->where('name', 'like', "%{$search}%")
                ->orWhere('email', 'like', "%{$search}%");
        });

        return Inertia::render('Users/Index', [
            'users' => $query->latest()->paginate(10)->withQueryString(),
            'filters' => $request->only('search'),
        ]);
    }

    public function create(): Response
    {
        $roles = $this->availableRoles(request()->user());

        return Inertia::render('Users/Form', [
            'userRecord' => null,
            'roles' => $roles,
            'warehouses' => Warehouse::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(StoreUserRequest $request): RedirectResponse
    {
        $user = User::create($request->safe()->except(['role', 'warehouse_ids', 'password_confirmation']));
        $user->syncRoles([$request->string('role')->toString()]);
        $user->warehouses()->sync($request->input('warehouse_ids', []));
        $this->auditLog->log('created', 'users', $user, [], $user->load('roles', 'warehouses')->toArray(), $request);

        return redirect()->route('users.index')->with('success', 'User created successfully.');
    }

    public function edit(User $user): Response
    {
        $roles = $this->availableRoles(request()->user());

        return Inertia::render('Users/Form', [
            'userRecord' => $user->load('roles', 'warehouses'),
            'roles' => $roles,
            'warehouses' => Warehouse::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function update(UpdateUserRequest $request, User $user): RedirectResponse
    {
        $old = $user->load('roles', 'warehouses')->toArray();
        $payload = $request->safe()->except(['role', 'warehouse_ids', 'password', 'password_confirmation']);

        if ($request->filled('password')) {
            $payload['password'] = $request->string('password')->toString();
        }

        $user->update($payload);
        $user->syncRoles([$request->string('role')->toString()]);
        $user->warehouses()->sync($request->input('warehouse_ids', []));

        $this->auditLog->log('updated', 'users', $user, $old, $user->load('roles', 'warehouses')->toArray(), $request);

        return redirect()->route('users.index')->with('success', 'User updated successfully.');
    }

    public function destroy(Request $request, User $user): RedirectResponse
    {
        $old = $user->toArray();
        $user->update(['status' => 'inactive']);
        $this->auditLog->log('deactivated', 'users', $user, $old, $user->fresh()->toArray(), $request);

        return redirect()->route('users.index')->with('success', 'User deactivated successfully.');
    }

    private function availableRoles(User $actor): array
    {
        if ($actor->hasRole('super-admin')) {
            return ['super-admin', 'admin-manager', 'warehouse-staff', 'viewer-auditor'];
        }

        return ['admin-manager', 'warehouse-staff', 'viewer-auditor'];
    }
}
