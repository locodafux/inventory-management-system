<?php

namespace App\Enums;

enum StockAdjustmentType: string
{
    case OpeningBalance = 'opening_balance';
    case StockIncrease = 'stock_increase';
    case StockDecrease = 'stock_decrease';
    case Damage = 'damage';
    case Loss = 'loss';
    case FoundStock = 'found_stock';
    case Correction = 'correction';
    case ExpiredStock = 'expired_stock';

    public function label(): string
    {
        return match ($this) {
            self::OpeningBalance => 'Opening Balance',
            self::StockIncrease => 'Stock Increase',
            self::StockDecrease => 'Stock Decrease',
            self::Damage => 'Damage',
            self::Loss => 'Loss',
            self::FoundStock => 'Found Stock',
            self::Correction => 'Correction',
            self::ExpiredStock => 'Expired Stock',
        };
    }

    public function direction(): string
    {
        return match ($this) {
            self::OpeningBalance, self::StockIncrease, self::FoundStock => 'increase',
            self::StockDecrease, self::Damage, self::Loss, self::ExpiredStock => 'decrease',
            self::Correction => 'increase',
        };
    }
}
