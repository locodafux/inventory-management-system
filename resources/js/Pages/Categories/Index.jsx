import ResourceIndexPage from '@/Pages/Shared/ResourceIndexPage';
import StatusBadge from '@/Components/App/StatusBadge';
import { Link } from '@inertiajs/react';

export default function CategoriesIndex({ categories, filters }) {
    return (
        <ResourceIndexPage
            title="Categories"
            description="Organize products with reusable classification rules."
            createHref={route('categories.create')}
            createLabel="Create Category"
            filters={filters}
            filterFields={[
                { name: 'search', label: 'Search' },
                { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
            ]}
            columns={[
                { key: 'name', label: 'Name', render: (row) => <Link href={route('categories.show', row.id)} className="font-semibold text-cyan-300">{row.name}</Link> },
                { key: 'parent', label: 'Parent', render: (row) => row.parent?.name ?? '—' },
                { key: 'products_count', label: 'Products' },
                { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
                { key: 'actions', label: 'Actions', render: (row) => <Link href={route('categories.edit', row.id)} className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Edit</Link> },
            ]}
            rows={categories}
        />
    );
}
