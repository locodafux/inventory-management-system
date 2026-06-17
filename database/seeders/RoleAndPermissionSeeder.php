<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Support\PermissionList;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class RoleAndPermissionSeeder extends Seeder
{
    public function run(): void
    {
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        foreach (PermissionList::all() as $permission) {
            Permission::findOrCreate($permission, 'web');
        }

        $superAdmin = Role::findOrCreate('super-admin', 'web');
        $admin = Role::findOrCreate('admin-manager', 'web');
        $warehouseStaff = Role::findOrCreate('warehouse-staff', 'web');
        $viewer = Role::findOrCreate('viewer-auditor', 'web');

        $superAdmin->syncPermissions(Permission::all());

        $admin->syncPermissions([
            'view_dashboard',
            'view_products',
            'create_products',
            'update_products',
            'deactivate_products',
            'view_categories',
            'manage_categories',
            'view_brands',
            'manage_brands',
            'view_units',
            'manage_units',
            'view_warehouses',
            'manage_warehouses',
            'view_suppliers',
            'manage_suppliers',
            'view_customers',
            'manage_customers',
            'view_inventory',
            'adjust_inventory',
            'view_inventory_movements',
            'view_audit_logs',
            'view_users',
            'create_users',
            'update_users',
            'deactivate_users',
        ]);

        $warehouseStaff->syncPermissions([
            'view_dashboard',
            'view_inventory',
            'adjust_inventory',
            'view_inventory_movements',
            'view_products',
            'view_warehouses',
        ]);

        $viewer->syncPermissions([
            'view_dashboard',
            'view_products',
            'view_inventory',
            'view_inventory_movements',
            'view_audit_logs',
        ]);
    }
}
