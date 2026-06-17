import ResourceIndexPage from '@/Pages/Shared/ResourceIndexPage';
import StatusBadge from '@/Components/App/StatusBadge';
import { Link } from '@inertiajs/react';

export default function ProductsIndex({ products, filters, categories, brands }) {
    function stockStatus(row) {
        const quantity = Number(row.total_stock_quantity ?? 0);
        const reorderPoint = Number(row.reorder_point ?? 0);

        if (quantity <= 0) {
            return 'out_of_stock';
        }

        if (quantity <= reorderPoint) {
            return 'low_stock';
        }

        return 'in_stock';
    }

    return (
        <ResourceIndexPage
            title="Products"
            description="Manage the product catalog, SKU rules, and reorder controls."
            createHref={route('products.create')}
            createLabel="Create Product"
            filters={filters}
            filterFields={[
                { name: 'search', label: 'Search' },
                { name: 'category_id', label: 'Category', type: 'select', options: categories.map((item) => ({ value: item.id, label: item.name })) },
                { name: 'brand_id', label: 'Brand', type: 'select', options: brands.map((item) => ({ value: item.id, label: item.name })) },
                { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }, { value: 'discontinued', label: 'Discontinued' }] },
                { name: 'sort', label: 'Sort', type: 'select', options: [{ value: 'name', label: 'Name' }, { value: 'sku', label: 'SKU' }, { value: 'category', label: 'Category' }, { value: 'status', label: 'Status' }, { value: 'created_at', label: 'Created Date' }] },
            ]}
            columns={[
                { key: 'name', label: 'Product', render: (row) => <Link href={route('products.show', row.id)} className="font-semibold text-cyan-300">{row.name}</Link> },
                { key: 'sku', label: 'SKU' },
                { key: 'category', label: 'Category', render: (row) => row.category?.name ?? '—' },
                { key: 'brand', label: 'Brand', render: (row) => row.brand?.name ?? '—' },
                { key: 'total_stock_quantity', label: 'Total Stock', render: (row) => row.total_stock_quantity ?? '0.00' },
                { key: 'stock_status', label: 'Stock Signal', render: (row) => <StatusBadge status={stockStatus(row)} /> },
                { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
                { key: 'actions', label: 'Actions', render: (row) => <Link href={route('products.edit', row.id)} className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Edit</Link> },
            ]}
            rows={products}
        />
    );
}
