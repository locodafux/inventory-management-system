import DataTable from '@/Components/App/DataTable';
import PageHeader from '@/Components/App/PageHeader';
import StatusBadge from '@/Components/App/StatusBadge';
import AppLayout from '@/Layouts/AppLayout';
import { formatDateTime } from '@/lib/format';
import { ui } from '@/lib/ui';

export default function ProductsShow({ product, movements }) {
    return (
        <AppLayout>
            <div className="space-y-6">
                <PageHeader
                    title={product.name}
                    description="Product detail, warehouse stock positions, and recent movement activity."
                />

                <section className={`grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-4 ${ui.card}`}>
                    <Detail label="SKU" value={product.sku} />
                    <Detail label="Status" value={<StatusBadge status={product.status} />} />
                    <Detail label="Category" value={product.category?.name ?? '—'} />
                    <Detail label="Brand" value={product.brand?.name ?? '—'} />
                    <Detail label="Unit" value={product.unit?.name ?? '—'} />
                    <Detail label="Supplier" value={product.supplier?.name ?? '—'} />
                    <Detail label="Total Stock On Hand" value={product.total_stock_quantity ?? '0.00'} />
                    <Detail label="Reorder Point" value={product.reorder_point} />
                    <Detail label="Product Image URL" value={product.image_path ?? '—'} />
                    <Detail label="Created Date" value={formatDateTime(product.created_at)} />
                    <Detail label="Updated Date" value={formatDateTime(product.updated_at)} />
                    <div className="md:col-span-2 xl:col-span-4">
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                            Description
                        </p>
                        <p className="mt-2 text-sm text-slate-700 dark:text-slate-100">
                            {product.description ?? '—'}
                        </p>
                    </div>
                </section>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-slate-950 dark:text-slate-50">
                        Stock By Warehouse
                    </h2>
                    <DataTable
                        columns={[
                            { key: 'warehouse', label: 'Warehouse', render: (row) => row.warehouse?.name },
                            { key: 'quantity_on_hand', label: 'On Hand' },
                            { key: 'available_quantity', label: 'Available' },
                            { key: 'last_movement_at', label: 'Last Movement', render: (row) => formatDateTime(row.last_movement_at) },
                        ]}
                        rows={product.stocks}
                        emptyTitle="No stock recorded yet"
                        emptyDescription="Use a stock adjustment to create the first inventory position for this product."
                    />
                </section>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-slate-950 dark:text-slate-50">
                        Recent Movements
                    </h2>
                    <DataTable
                        columns={[
                            { key: 'number', label: 'Movement' },
                            { key: 'warehouse', label: 'Warehouse', render: (row) => row.warehouse?.name },
                            { key: 'type', label: 'Type', render: (row) => <StatusBadge status={row.type} /> },
                            { key: 'quantity_changed', label: 'Change' },
                            { key: 'moved_at', label: 'Moved At', render: (row) => formatDateTime(row.moved_at) },
                        ]}
                        rows={movements}
                    />
                </section>
            </div>
        </AppLayout>
    );
}

function Detail({ label, value }) {
    return (
        <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {label}
            </p>
            <div className="mt-2 text-sm text-slate-700 dark:text-slate-100">{value}</div>
        </div>
    );
}
