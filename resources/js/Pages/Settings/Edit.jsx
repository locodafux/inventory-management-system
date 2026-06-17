import ResourceFormPage from '@/Pages/Shared/ResourceFormPage';

export default function SettingsEdit({ settings }) {
    return (
        <ResourceFormPage
            title="System Settings"
            description="Control core Phase 1 operational behavior and defaults."
            fields={[
                { name: 'company_name', label: 'Company Name' },
                { name: 'company_logo', label: 'Company Logo URL' },
                { name: 'currency', label: 'Currency' },
                { name: 'time_zone', label: 'Time Zone' },
                { name: 'date_format', label: 'Date Format' },
                { name: 'default_reorder_point', label: 'Default Reorder Point', type: 'number' },
                { name: 'allow_negative_inventory', label: 'Allow Negative Inventory', type: 'checkbox', helpText: 'Allow posted decreases to move stock below zero.' },
                { name: 'low_stock_alert_enabled', label: 'Low Stock Alerts', type: 'checkbox', helpText: 'Enable low-stock visual alerts across the interface.' },
            ]}
            initialValues={{
                company_name: settings.company_name ?? '',
                company_logo: settings.company_logo ?? '',
                currency: settings.currency ?? 'USD',
                time_zone: settings.time_zone ?? 'UTC',
                date_format: settings.date_format ?? 'Y-m-d',
                default_reorder_point: settings.default_reorder_point ?? 0,
                allow_negative_inventory: Boolean(settings.allow_negative_inventory),
                low_stock_alert_enabled: Boolean(settings.low_stock_alert_enabled),
            }}
            submitLabel="Update Settings"
            submitMethod="put"
            submitUrl={route('settings.update')}
            confirmWhen={() => 'Apply these settings changes? Critical inventory behavior may update immediately.'}
        />
    );
}
