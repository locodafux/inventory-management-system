<?php

namespace App\Actions\Inventory;

use App\Enums\StockAdjustmentStatus;
use App\Models\InventoryMovement;
use App\Models\InventoryStock;
use App\Models\StockAdjustment;
use App\Models\User;
use App\Services\SettingsService;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class PostStockAdjustmentAction
{
    public function __construct(private SettingsService $settings) {}

    public function handle(StockAdjustment $adjustment, User $user): StockAdjustment
    {
        if ($adjustment->status !== StockAdjustmentStatus::Draft) {
            throw new RuntimeException('Only draft adjustments can be posted.');
        }

        return DB::transaction(function () use ($adjustment, $user) {
            $stock = InventoryStock::query()
                ->lockForUpdate()
                ->firstOrCreate(
                    [
                        'product_id' => $adjustment->product_id,
                        'warehouse_id' => $adjustment->warehouse_id,
                    ],
                    [
                        'quantity_on_hand' => 0,
                        'available_quantity' => 0,
                        'average_cost' => $adjustment->product->cost_price,
                    ],
                );

            $before = (float) $stock->quantity_on_hand;
            $change = (float) $adjustment->quantity;
            $after = $adjustment->direction === 'increase' ? $before + $change : $before - $change;

            $allowNegative = (bool) $this->settings->get('allow_negative_inventory', false);

            if (! $allowNegative && $after < 0) {
                throw new RuntimeException('This adjustment would make stock negative.');
            }

            $stock->update([
                'quantity_on_hand' => $after,
                'available_quantity' => $after,
                'average_cost' => $stock->average_cost ?? $adjustment->product->cost_price,
                'last_movement_at' => now(),
            ]);

            InventoryMovement::create([
                'number' => 'MOV-'.now()->format('YmdHis').'-'.$adjustment->id,
                'product_id' => $adjustment->product_id,
                'warehouse_id' => $adjustment->warehouse_id,
                'stock_adjustment_id' => $adjustment->id,
                'quantity_before' => $before,
                'quantity_changed' => $adjustment->direction === 'increase' ? $change : ($change * -1),
                'quantity_after' => $after,
                'type' => $adjustment->type,
                'reference_number' => $adjustment->number,
                'reference_type' => 'stock_adjustment',
                'performed_by' => $user->id,
                'reason' => $adjustment->reason,
                'notes' => $adjustment->notes,
                'moved_at' => now(),
            ]);

            $adjustment->update([
                'status' => StockAdjustmentStatus::Posted,
                'posted_by' => $user->id,
                'posted_at' => now(),
            ]);

            return $adjustment->fresh(['product', 'warehouse', 'creator', 'poster']);
        });
    }
}
