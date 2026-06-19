import ResourceIndexPage from '@/Pages/Shared/ResourceIndexPage';
import StatusBadge from '@/Components/App/StatusBadge';
import { Link } from '@inertiajs/react';
import { ui } from '@/lib/ui';

export default function CustomersIndex({ customers, filters }) {
    return (
        <ResourceIndexPage
            title="Customers"
            description="Maintain customer records for future fulfillment workflows."
            createHref={route('customers.create')}
            createLabel="Create Customer"
            filters={filters}
            filterFields={[
                { name: 'search', label: 'Search' },
                { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
            ]}
            columns={[
                { key: 'name', label: 'Customer', render: (row) => <Link href={route('customers.show', row.id)} className={ui.tableLink}>{row.name}</Link> },
                { key: 'code', label: 'Code' },
                { key: 'email', label: 'Email' },
                { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
                { key: 'actions', label: 'Actions', render: (row) => <Link href={route('customers.edit', row.id)} className={ui.actionLink}>Edit</Link> },
            ]}
            rows={customers}
        />
    );
}
