<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateSettingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('manage_settings');
    }

    public function rules(): array
    {
        return [
            'company_name' => ['required', 'string', 'max:255'],
            'company_logo' => ['nullable', 'string', 'max:2048'],
            'currency' => ['required', 'string', 'max:10'],
            'time_zone' => ['required', 'string', 'max:255'],
            'date_format' => ['required', 'string', 'max:50'],
            'allow_negative_inventory' => ['required', 'boolean'],
            'low_stock_alert_enabled' => ['required', 'boolean'],
            'default_reorder_point' => ['nullable', 'integer', 'min:0'],
        ];
    }
}
