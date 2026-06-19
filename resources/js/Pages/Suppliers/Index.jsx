import ResourceIndexPage from '@/Pages/Shared/ResourceIndexPage';
import StatusBadge from '@/Components/App/StatusBadge';
import { Link } from '@inertiajs/react';
import { ui } from '@/lib/ui';

export default function SuppliersIndex({ suppliers, filters }) {
    return (
        <ResourceIndexPage
            title="Suppliers"
            description="Maintain vendor records and purchasing relationships."
            createHref={route('suppliers.create')}
            createLabel="Create Supplier"
            filters={filters}
            filterFields={[
                { name: 'search', label: 'Search' },
                { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
            ]}
            columns={[
                {
                    key: 'name',
                    label: 'Supplier Name',
                    render: (row) => (
                        <Link href={route('suppliers.show', row.id)} className={ui.link}>
                            {row.name}
                        </Link>
                    ),
                },
                { key: 'contact_person', label: 'Contact Person', render: (row) => row.contact_person ?? '—' },
                { key: 'email', label: 'Email', render: (row) => row.email ?? '—' },
                { key: 'phone', label: 'Phone', render: (row) => row.phone ?? '—' },
                { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
                { key: 'last_order', label: 'Last Order', render: (row) => row.last_order_at ?? '—' },
                {
                    key: 'actions',
                    label: 'Actions',
                    render: (row) => (
                        <div className="flex items-center gap-3">
                            <Link href={route('suppliers.show', row.id)} className="text-sm font-medium text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-slate-100">
                                View
                            </Link>
                            <Link href={route('suppliers.edit', row.id)} className={ui.link}>
                                Edit
                            </Link>
                        </div>
                    ),
                },
            ]}
            rows={suppliers}
            emptyTitle="No suppliers found"
            emptyDescription="Create your first supplier to start tracking vendor contacts and purchasing relationships."
        />
    );
}
