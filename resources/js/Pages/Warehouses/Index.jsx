import ResourceIndexPage from '@/Pages/Shared/ResourceIndexPage';
import StatusBadge from '@/Components/App/StatusBadge';
import { Link } from '@inertiajs/react';

export default function WarehousesIndex({ warehouses, filters }) {
    return (
        <ResourceIndexPage
            title="Warehouses"
            description="Manage physical stock locations and visibility boundaries."
            createHref={route('warehouses.create')}
            createLabel="Create Warehouse"
            filters={filters}
            filterFields={[
                { name: 'search', label: 'Search' },
                { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
            ]}
            columns={[
                { key: 'name', label: 'Name', render: (row) => <Link href={route('warehouses.show', row.id)} className="font-semibold text-cyan-300">{row.name}</Link> },
                { key: 'code', label: 'Code' },
                { key: 'stocks_count', label: 'Stock Records' },
                { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
                { key: 'actions', label: 'Actions', render: (row) => <Link href={route('warehouses.edit', row.id)} className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Edit</Link> },
            ]}
            rows={warehouses}
        />
    );
}
