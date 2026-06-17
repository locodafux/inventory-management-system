<?php

namespace App\Http\Requests;

use App\Enums\StockAdjustmentStatus;
use App\Enums\StockAdjustmentType;
use App\Support\WarehouseAccess;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateStockAdjustmentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('adjust_inventory');
    }

    public function rules(): array
    {
        return [
            'warehouse_id' => [
                'required',
                Rule::in(WarehouseAccess::ids($this->user())),
                Rule::exists('warehouses', 'id')->where('status', 'active'),
            ],
            'product_id' => [
                'required',
                Rule::exists('products', 'id')->where('status', 'active'),
            ],
            'type' => ['required', Rule::enum(StockAdjustmentType::class)],
            'quantity' => ['required', 'numeric', 'gt:0'],
            'reason' => ['required', 'string'],
            'notes' => ['nullable', 'string'],
            'status' => ['required', Rule::enum(StockAdjustmentStatus::class)],
        ];
    }
}
