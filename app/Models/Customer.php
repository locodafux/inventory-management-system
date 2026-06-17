<?php

namespace App\Models;

use App\Enums\RecordStatus;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'name',
    'code',
    'contact_person',
    'email',
    'phone',
    'billing_address',
    'shipping_address',
    'notes',
    'status',
])]
class Customer extends Model
{
    protected function casts(): array
    {
        return [
            'status' => RecordStatus::class,
        ];
    }
}
