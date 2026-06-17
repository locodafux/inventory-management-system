<?php

namespace App\Models;

use App\Enums\StockAdjustmentStatus;
use App\Enums\StockAdjustmentType;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'number',
    'warehouse_id',
    'product_id',
    'type',
    'direction',
    'quantity',
    'reason',
    'notes',
    'status',
    'created_by',
    'posted_by',
    'posted_at',
])]
class StockAdjustment extends Model
{
    protected function casts(): array
    {
        return [
            'quantity' => 'decimal:2',
            'posted_at' => 'datetime',
            'status' => StockAdjustmentStatus::class,
            'type' => StockAdjustmentType::class,
        ];
    }

    public function warehouse(): BelongsTo
    {
        return $this->belongsTo(Warehouse::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function poster(): BelongsTo
    {
        return $this->belongsTo(User::class, 'posted_by');
    }
}
