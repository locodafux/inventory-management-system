<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateSettingRequest;
use App\Services\AuditLogService;
use App\Services\SettingsService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    public function __construct(
        private SettingsService $settings,
        private AuditLogService $auditLog,
    ) {}

    public function edit(): Response
    {
        return Inertia::render('Settings/Edit', [
            'settings' => $this->settings->all(),
        ]);
    }

    public function update(UpdateSettingRequest $request): RedirectResponse
    {
        $old = $this->settings->all();

        foreach ($request->validated() as $key => $value) {
            $this->settings->set($key, $value);
        }

        $this->auditLog->log('updated', 'settings', null, $old, $this->settings->all(), $request);

        return redirect()->route('settings.edit')->with('success', 'Settings updated successfully.');
    }
}
