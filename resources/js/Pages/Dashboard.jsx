import DataTable from '@/Components/App/DataTable';
import PageHeader from '@/Components/App/PageHeader';
import StatCard from '@/Components/App/StatCard';
import StatusBadge from '@/Components/App/StatusBadge';
import AppLayout from '@/Layouts/AppLayout';
import { formatMoney, formatNumber } from '@/lib/format';
import { router } from '@inertiajs/react';

export default function Dashboard({
    stats,
    recentMovements,
    lowStockProducts,
    outOfStockProducts,
    recentProducts,
    filters,
    warehouses,
    categories,
    brands,
}) {
    function updateFilter(name, value) {
        router.get(
            route('dashboard'),
            { ...filters, [name]: value },
            { preserveState: true, replace: true },
        );
    }

    return (
        <AppLayout>
            <div className="space-y-8">
                <PageHeader
                    title="Dashboard"
                    description="Operational overview for inventory, stock pressure, and recent movement activity."
                />

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    <StatCard label="Total Products" value={formatNumber(stats.total_products)} />
                    <StatCard label="Active Products" value={formatNumber(stats.active_products)} />
                    <StatCard label="Total Stock Qty" value={formatNumber(stats.total_stock_quantity)} />
                    <StatCard label="Stock Value" value={formatMoney(stats.total_stock_value)} />
                    <StatCard label="Low Stock" value={formatNumber(stats.low_stock_items)} tone="alert" />
                    <StatCard label="Out of Stock" value={formatNumber(stats.out_of_stock_items)} tone="danger" />
                    <StatCard label="Warehouses" value={formatNumber(stats.total_warehouses)} />
                    <StatCard label="Suppliers" value={formatNumber(stats.total_suppliers)} />
                </div>

                <div className="grid gap-4 border border-white/10 bg-zinc-950/70 p-4 md:grid-cols-3">
                    <label className="text-sm text-zinc-300">
                        <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                            Warehouse
                        </span>
                        <select
                            value={filters.warehouse_id ?? ''}
                            onChange={(event) => updateFilter('warehouse_id', event.target.value)}
                            className="w-full border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
                        >
                            <option value="">All</option>
                            {warehouses.map((item) => (
                                <option key={item.id} value={item.id}>
                                    {item.name}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label className="text-sm text-zinc-300">
                        <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                            Category
                        </span>
                        <select
                            value={filters.category_id ?? ''}
                            onChange={(event) => updateFilter('category_id', event.target.value)}
                            className="w-full border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
                        >
                            <option value="">All</option>
                            {categories.map((item) => (
                                <option key={item.id} value={item.id}>
                                    {item.name}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label className="text-sm text-zinc-300">
                        <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                            Brand
                        </span>
                        <select
                            value={filters.brand_id ?? ''}
                            onChange={(event) => updateFilter('brand_id', event.target.value)}
                            className="w-full border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
                        >
                            <option value="">All</option>
                            {brands.map((item) => (
                                <option key={item.id} value={item.id}>
                                    {item.name}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>

                <div className="grid gap-6 xl:grid-cols-3">
                    <section className="xl:col-span-2">
                        <h2 className="mb-4 text-xl font-black uppercase tracking-[0.08em] text-zinc-50">
                            Recent Inventory Movements
                        </h2>
                        <DataTable
                            columns={[
                                { key: 'number', label: 'Movement' },
                                { key: 'product', label: 'Product', render: (row) => row.product?.name },
                                { key: 'warehouse', label: 'Warehouse', render: (row) => row.warehouse?.name },
                                { key: 'quantity_changed', label: 'Change' },
                                { key: 'type', label: 'Type', render: (row) => <StatusBadge status={row.type} /> },
                            ]}
                            rows={recentMovements}
                            emptyTitle="No movements posted yet"
                            emptyDescription="Posted stock adjustments will appear here."
                        />
                    </section>

                    <div className="space-y-6">
                        <section>
                            <h2 className="mb-4 text-xl font-black uppercase tracking-[0.08em] text-zinc-50">
                                Low Stock
                            </h2>
                            <DataTable
                                columns={[
                                    { key: 'product', label: 'Product', render: (row) => row.product?.name },
                                    { key: 'quantity_on_hand', label: 'Qty' },
                                ]}
                                rows={lowStockProducts}
                            />
                        </section>

                        <section>
                            <h2 className="mb-4 text-xl font-black uppercase tracking-[0.08em] text-zinc-50">
                                Out of Stock
                            </h2>
                            <DataTable
                                columns={[
                                    { key: 'product', label: 'Product', render: (row) => row.product?.name },
                                    { key: 'quantity_on_hand', label: 'Qty' },
                                ]}
                                rows={outOfStockProducts}
                            />
                        </section>

                        <section>
                            <h2 className="mb-4 text-xl font-black uppercase tracking-[0.08em] text-zinc-50">
                                Recently Added Products
                            </h2>
                            <DataTable
                                columns={[
                                    { key: 'name', label: 'Name' },
                                    { key: 'sku', label: 'SKU' },
                                    { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
                                ]}
                                rows={recentProducts}
                            />
                        </section>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
