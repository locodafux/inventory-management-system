<?php

namespace App\Services;

use App\Models\AuditLog;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;

class AuditLogService
{
    public function log(
        string $action,
        string $module,
        ?Model $record = null,
        array $oldValues = [],
        array $newValues = [],
        ?Request $request = null,
    ): AuditLog {
        return AuditLog::create([
            'user_id' => $request?->user()?->id,
            'action' => $action,
            'module' => $module,
            'record_id' => $record?->getKey(),
            'record_label' => method_exists($record, 'getAttribute')
                ? ($record?->getAttribute('name') ?? $record?->getAttribute('number') ?? null)
                : null,
            'old_values' => $oldValues ?: null,
            'new_values' => $newValues ?: null,
            'ip_address' => $request?->ip(),
            'user_agent' => $request?->userAgent(),
            'created_at' => now(),
        ]);
    }
}
