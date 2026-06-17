<?php

namespace App\Services;

use App\Models\Setting;

class SettingsService
{
    public function all(): array
    {
        return Setting::query()->pluck('value', 'key')->map(
            fn ($value) => is_array($value) && array_key_exists('value', $value) ? $value['value'] : $value,
        )->all();
    }

    public function get(string $key, mixed $default = null): mixed
    {
        $setting = Setting::query()->where('key', $key)->first();

        if (! $setting) {
            return $default;
        }

        return is_array($setting->value) && array_key_exists('value', $setting->value)
            ? $setting->value['value']
            : $setting->value;
    }

    public function set(string $key, mixed $value): Setting
    {
        return Setting::query()->updateOrCreate(
            ['key' => $key],
            ['value' => ['value' => $value]],
        );
    }
}
