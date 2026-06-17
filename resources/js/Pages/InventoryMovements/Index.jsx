import ResourceIndexPage from '@/Pages/Shared/ResourceIndexPage';
import StatusBadge from '@/Components/App/StatusBadge';
import { formatDateTime } from '@/lib/format';

export default function InventoryMovementsIndex({ movements, filters, products, warehouses, users }) {
    return (
        <ResourceIndexPage
            title="Movement History"
            description="Immutable stock movement trail for posted adjustments."
            filters={filters}
            filterFields={[
                { name: 'warehouse_id', label: 'Warehouse', type: 'select', options: warehouses.map((item) => ({ value: item.id, label: item.name })) },
                { name: 'product_id', label: 'Product', type: 'select', options: products.map((item) => ({ value: item.id, label: `${item.name} (${item.sku})` })) },
                { name: 'sku', label: 'SKU' },
                { name: 'type', label: 'Type' },
                { name: 'user_id', label: 'User', type: 'select', options: users.map((item) => ({ value: item.id, label: item.name })) },
                { name: 'date_from', label: 'Date From' },
                { name: 'date_to', label: 'Date To' },
            ]}
            columns={[
                { key: 'number', label: 'Movement' },
                { key: 'moved_at', label: 'Date', render: (row) => formatDateTime(row.moved_at) },
                { key: 'product', label: 'Product', render: (row) => row.product?.name },
                { key: 'sku', label: 'SKU', render: (row) => row.product?.sku },
                { key: 'warehouse', label: 'Warehouse', render: (row) => row.warehouse?.name },
                { key: 'type', label: 'Type', render: (row) => <StatusBadge status={row.type} /> },
                { key: 'quantity_before', label: 'Before' },
                { key: 'quantity_changed', label: 'Change' },
                { key: 'quantity_after', label: 'After' },
                { key: 'performer', label: 'Performed By', render: (row) => row.performer?.name ?? '—' },
                { key: 'reference_number', label: 'Reference' },
            ]}
            rows={movements}
        />
    );
}
