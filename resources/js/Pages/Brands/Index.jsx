import ResourceIndexPage from '@/Pages/Shared/ResourceIndexPage';
import StatusBadge from '@/Components/App/StatusBadge';
import { Link } from '@inertiajs/react';
import { ui } from '@/lib/ui';

export default function BrandsIndex({ brands, filters }) {
    return (
        <ResourceIndexPage
            title="Brands"
            description="Track manufacturers and product lines for filtering and reporting."
            createHref={route('brands.create')}
            createLabel="Create Brand"
            filters={filters}
            filterFields={[
                { name: 'search', label: 'Search' },
                { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
            ]}
            columns={[
                { key: 'name', label: 'Name', render: (row) => <Link href={route('brands.show', row.id)} className={ui.tableLink}>{row.name}</Link> },
                { key: 'products_count', label: 'Products' },
                { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
                { key: 'actions', label: 'Actions', render: (row) => <Link href={route('brands.edit', row.id)} className={ui.actionLink}>Edit</Link> },
            ]}
            rows={brands}
        />
    );
}
