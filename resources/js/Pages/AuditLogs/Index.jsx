import ResourceIndexPage from '@/Pages/Shared/ResourceIndexPage';

export default function AuditLogsIndex({ auditLogs, filters, users }) {
    return (
        <ResourceIndexPage
            title="Audit Logs"
            description="Read-only activity trail for critical Phase 1 actions."
            filters={filters}
            filterFields={[
                { name: 'user_id', label: 'User', type: 'select', options: users.map((item) => ({ value: item.id, label: item.name })) },
                { name: 'module', label: 'Module' },
                { name: 'action', label: 'Action' },
                { name: 'date_from', label: 'Date From' },
                { name: 'date_to', label: 'Date To' },
            ]}
            columns={[
                { key: 'created_at', label: 'Date' },
                { key: 'user', label: 'User', render: (row) => row.user?.name ?? 'System' },
                { key: 'module', label: 'Module' },
                { key: 'action', label: 'Action' },
                { key: 'record_label', label: 'Record' },
            ]}
            rows={auditLogs}
        />
    );
}
