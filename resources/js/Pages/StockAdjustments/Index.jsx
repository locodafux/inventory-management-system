import ResourceIndexPage from '@/Pages/Shared/ResourceIndexPage';
import StatusBadge from '@/Components/App/StatusBadge';
import { Link } from '@inertiajs/react';

export default function StockAdjustmentsIndex({ adjustments, filters, warehouses, adjustmentTypes }) {
    return (
        <ResourceIndexPage
            title="Stock Adjustments"
            description="The only stock-changing workflow in Phase 1."
            createHref={route('stock-adjustments.create')}
            createLabel="Create Adjustment"
            filters={filters}
            filterFields={[
                { name: 'warehouse_id', label: 'Warehouse', type: 'select', options: warehouses.map((item) => ({ value: item.id, label: item.name })) },
                { name: 'status', label: 'Status', type: 'select', options: [{ value: 'draft', label: 'Draft' }, { value: 'posted', label: 'Posted' }, { value: 'cancelled', label: 'Cancelled' }] },
                { name: 'type', label: 'Type', type: 'select', options: adjustmentTypes },
            ]}
            columns={[
                { key: 'number', label: 'Adjustment', render: (row) => <Link href={route('stock-adjustments.show', row.id)} className="font-semibold text-cyan-300">{row.number}</Link> },
                { key: 'warehouse', label: 'Warehouse', render: (row) => row.warehouse?.name },
                { key: 'product', label: 'Product', render: (row) => row.product?.name },
                { key: 'type', label: 'Type', render: (row) => <StatusBadge status={row.type} /> },
                { key: 'quantity', label: 'Qty' },
                { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
                { key: 'actions', label: 'Actions', render: (row) => row.status === 'draft' ? <Link href={route('stock-adjustments.edit', row.id)} className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Edit</Link> : <Link href={route('stock-adjustments.show', row.id)} className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">View</Link> },
            ]}
            rows={adjustments}
        />
    );
}
