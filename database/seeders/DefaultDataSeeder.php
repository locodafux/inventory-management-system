<?php

namespace Database\Seeders;

use App\Enums\RecordStatus;
use App\Models\Setting;
use App\Models\Unit;
use Illuminate\Database\Seeder;

class DefaultDataSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            ['name' => 'Piece', 'abbreviation' => 'pcs'],
            ['name' => 'Box', 'abbreviation' => 'box'],
            ['name' => 'Case', 'abbreviation' => 'case'],
            ['name' => 'Kilogram', 'abbreviation' => 'kg'],
            ['name' => 'Gram', 'abbreviation' => 'g'],
            ['name' => 'Liter', 'abbreviation' => 'L'],
            ['name' => 'Meter', 'abbreviation' => 'm'],
        ] as $unit) {
            Unit::query()->updateOrCreate(
                ['abbreviation' => $unit['abbreviation']],
                [...$unit, 'status' => RecordStatus::Active],
            );
        }

        foreach ([
            'company_name' => 'Inventory Management System',
            'company_logo' => null,
            'currency' => 'USD',
            'time_zone' => 'UTC',
            'date_format' => 'Y-m-d',
            'allow_negative_inventory' => false,
            'low_stock_alert_enabled' => true,
            'default_reorder_point' => 0,
        ] as $key => $value) {
            Setting::query()->updateOrCreate(
                ['key' => $key],
                ['value' => ['value' => $value]],
            );
        }
    }
}
