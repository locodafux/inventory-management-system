<?php

namespace App\Support;

use App\Models\User;

class WarehouseAccess
{
    /**
     * @return array<int, int>
     */
    public static function ids(User $user): array
    {
        if ($user->hasRole('super-admin') || $user->hasRole('admin-manager')) {
            return \App\Models\Warehouse::query()->pluck('id')->all();
        }

        return $user->warehouses()->pluck('warehouses.id')->all();
    }
}
