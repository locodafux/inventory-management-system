import ResourceIndexPage from '@/Pages/Shared/ResourceIndexPage';
import StatusBadge from '@/Components/App/StatusBadge';
import { Link } from '@inertiajs/react';

export default function UnitsIndex({ units, filters }) {
    return (
        <ResourceIndexPage
            title="Units"
            description="Manage the base measurement units used by products."
            createHref={route('units.create')}
            createLabel="Create Unit"
            filters={filters}
            filterFields={[
                { name: 'search', label: 'Search' },
                { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
            ]}
            columns={[
                { key: 'name', label: 'Name', render: (row) => <Link href={route('units.show', row.id)} className="font-semibold text-cyan-300">{row.name}</Link> },
                { key: 'abbreviation', label: 'Abbreviation' },
                { key: 'products_count', label: 'Products' },
                { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
                { key: 'actions', label: 'Actions', render: (row) => <Link href={route('units.edit', row.id)} className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Edit</Link> },
            ]}
            rows={units}
        />
    );
}
