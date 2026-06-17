<?php

namespace App\Http\Controllers;

use App\Models\AuditLog;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AuditLogController extends Controller
{
    public function index(Request $request): Response
    {
        $query = AuditLog::query()->with('user');

        $query->when($request->integer('user_id'), fn ($builder, $userId) => $builder->where('user_id', $userId));
        $query->when($request->string('module')->toString(), fn ($builder, $module) => $builder->where('module', $module));
        $query->when($request->string('action')->toString(), fn ($builder, $action) => $builder->where('action', $action));
        $query->when($request->date('date_from'), fn ($builder, $dateFrom) => $builder->whereDate('created_at', '>=', $dateFrom));
        $query->when($request->date('date_to'), fn ($builder, $dateTo) => $builder->whereDate('created_at', '<=', $dateTo));

        return Inertia::render('AuditLogs/Index', [
            'auditLogs' => $query->latest('created_at')->paginate(20)->withQueryString(),
            'filters' => $request->only(['user_id', 'module', 'action', 'date_from', 'date_to']),
            'users' => User::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }
}
