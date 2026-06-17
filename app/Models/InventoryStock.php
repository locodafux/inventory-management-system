<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'product_id',
    'warehouse_id',
    'quantity_on_hand',
    'available_quantity',
    'average_cost',
    'last_movement_at',
])]
class InventoryStock extends Model
{
    protected function casts(): array
    {
        return [
            'quantity_on_hand' => 'decimal:2',
            'available_quantity' => 'decimal:2',
            'average_cost' => 'decimal:2',
            'last_movement_at' => 'datetime',
        ];
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function warehouse(): BelongsTo
    {
        return $this->belongsTo(Warehouse::class);
    }
}
