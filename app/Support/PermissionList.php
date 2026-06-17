<?php

namespace App\Support;

class PermissionList
{
    /**
     * @return array<int, string>
     */
    public static function all(): array
    {
        return [
            'view_dashboard',
            'view_users',
            'create_users',
            'update_users',
            'deactivate_users',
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
            'manage_settings',
        ];
    }
}
