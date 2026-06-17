import ResourceIndexPage from '@/Pages/Shared/ResourceIndexPage';
import StatusBadge from '@/Components/App/StatusBadge';

export default function InventoryIndex({ inventory, filters, warehouses, categories, brands }) {
    function stockStatus(row) {
        const quantity = Number(row.quantity_on_hand ?? 0);
        const reorderPoint = Number(row.product?.reorder_point ?? 0);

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
            title="Inventory"
            description="Current on-hand and available stock by warehouse."
            filters={filters}
            filterFields={[
                { name: 'search', label: 'Search' },
                { name: 'warehouse_id', label: 'Warehouse', type: 'select', options: warehouses.map((item) => ({ value: item.id, label: item.name })) },
                { name: 'category_id', label: 'Category', type: 'select', options: categories.map((item) => ({ value: item.id, label: item.name })) },
                { name: 'brand_id', label: 'Brand', type: 'select', options: brands.map((item) => ({ value: item.id, label: item.name })) },
                { name: 'stock_status', label: 'Stock Status', type: 'select', options: [{ value: 'in_stock', label: 'In Stock' }, { value: 'low_stock', label: 'Low Stock' }, { value: 'out_of_stock', label: 'Out of Stock' }] },
            ]}
            columns={[
                { key: 'product', label: 'Product', render: (row) => row.product?.name },
                { key: 'sku', label: 'SKU', render: (row) => row.product?.sku },
                { key: 'category', label: 'Category', render: (row) => row.product?.category?.name ?? '—' },
                { key: 'brand', label: 'Brand', render: (row) => row.product?.brand?.name ?? '—' },
                { key: 'warehouse', label: 'Warehouse', render: (row) => row.warehouse?.name },
                { key: 'quantity_on_hand', label: 'On Hand' },
                { key: 'available_quantity', label: 'Available' },
                { key: 'reorder_point', label: 'Reorder Point', render: (row) => row.product?.reorder_point ?? 0 },
                { key: 'stock_status', label: 'Stock Status', render: (row) => <StatusBadge status={stockStatus(row)} /> },
                { key: 'last_movement_at', label: 'Last Movement' },
            ]}
            rows={inventory}
        />
    );
}
