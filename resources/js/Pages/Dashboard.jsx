import DataTable from '@/Components/App/DataTable';
import PageHeader from '@/Components/App/PageHeader';
import StatCard from '@/Components/App/StatCard';
import StatusBadge from '@/Components/App/StatusBadge';
import SelectInput from '@/Components/SelectInput';
import AppLayout from '@/Layouts/AppLayout';
import { formatMoney, formatNumber } from '@/lib/format';
import { router } from '@inertiajs/react';
import {
    Grid,
    Paper,
    Stack,
    Typography,
} from '@mui/material';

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
            <Stack spacing={4}>
                <PageHeader
                    title="Dashboard"
                    description="Operational overview for inventory, stock pressure, and recent movement activity."
                />

                <Grid container spacing={2}>
                    {[
                        ['Total Products', formatNumber(stats.total_products)],
                        ['Active Products', formatNumber(stats.active_products)],
                        ['Total Stock Qty', formatNumber(stats.total_stock_quantity)],
                        ['Stock Value', formatMoney(stats.total_stock_value)],
                        ['Low Stock', formatNumber(stats.low_stock_items), 'alert'],
                        ['Out of Stock', formatNumber(stats.out_of_stock_items), 'danger'],
                        ['Warehouses', formatNumber(stats.total_warehouses)],
                        ['Suppliers', formatNumber(stats.total_suppliers)],
                    ].map(([label, value, tone]) => (
                        <Grid key={label} size={{ xs: 12, md: 6, xl: 3 }}>
                            <StatCard label={label} value={value} tone={tone} />
                        </Grid>
                    ))}
                </Grid>

                <Paper variant="outlined" sx={{ p: 2.5 }}>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                Warehouse
                            </Typography>
                            <SelectInput
                                value={filters.warehouse_id ?? ''}
                                onChange={(event) => updateFilter('warehouse_id', event.target.value)}
                            >
                                <option value="">All</option>
                                {warehouses.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name}
                                    </option>
                                ))}
                            </SelectInput>
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                Category
                            </Typography>
                            <SelectInput
                                value={filters.category_id ?? ''}
                                onChange={(event) => updateFilter('category_id', event.target.value)}
                            >
                                <option value="">All</option>
                                {categories.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name}
                                    </option>
                                ))}
                            </SelectInput>
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                Brand
                            </Typography>
                            <SelectInput
                                value={filters.brand_id ?? ''}
                                onChange={(event) => updateFilter('brand_id', event.target.value)}
                            >
                                <option value="">All</option>
                                {brands.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name}
                                    </option>
                                ))}
                            </SelectInput>
                        </Grid>
                    </Grid>
                </Paper>
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, xl: 8 }}>
                        <Typography variant="h3" sx={{ mb: 2 }}>
                            Recent Inventory Movements
                        </Typography>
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
                    </Grid>

                    <Grid size={{ xs: 12, xl: 4 }}>
                        <Stack spacing={3}>
                            <section>
                                <Typography variant="h3" sx={{ mb: 2 }}>
                                    Low Stock
                                </Typography>
                                <DataTable
                                    columns={[
                                        { key: 'product', label: 'Product', render: (row) => row.product?.name },
                                        { key: 'quantity_on_hand', label: 'Qty' },
                                    ]}
                                    rows={lowStockProducts}
                                />
                            </section>

                            <section>
                                <Typography variant="h3" sx={{ mb: 2 }}>
                                    Out of Stock
                                </Typography>
                                <DataTable
                                    columns={[
                                        { key: 'product', label: 'Product', render: (row) => row.product?.name },
                                        { key: 'quantity_on_hand', label: 'Qty' },
                                    ]}
                                    rows={outOfStockProducts}
                                />
                            </section>

                            <section>
                                <Typography variant="h3" sx={{ mb: 2 }}>
                                    Recently Added Products
                                </Typography>
                                <DataTable
                                    columns={[
                                        { key: 'name', label: 'Name' },
                                        { key: 'sku', label: 'SKU' },
                                        { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
                                    ]}
                                    rows={recentProducts}
                                />
                            </section>
                        </Stack>
                    </Grid>
                </Grid>
            </Stack>
        </AppLayout>
    );
}
