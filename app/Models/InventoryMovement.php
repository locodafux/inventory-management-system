<?php

namespace App\Models;

use App\Enums\StockAdjustmentType;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'number',
    'product_id',
    'warehouse_id',
    'stock_adjustment_id',
    'quantity_before',
    'quantity_changed',
    'quantity_after',
    'type',
    'reference_number',
    'reference_type',
    'performed_by',
    'reason',
    'notes',
    'moved_at',
])]
class InventoryMovement extends Model
{
    protected function casts(): array
    {
        return [
            'quantity_before' => 'decimal:2',
            'quantity_changed' => 'decimal:2',
            'quantity_after' => 'decimal:2',
            'moved_at' => 'datetime',
            'type' => StockAdjustmentType::class,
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

    public function stockAdjustment(): BelongsTo
    {
        return $this->belongsTo(StockAdjustment::class);
    }

    public function performer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'performed_by');
    }
}
