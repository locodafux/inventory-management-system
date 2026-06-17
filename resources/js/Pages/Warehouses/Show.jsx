import ResourceShowPage from '@/Pages/Shared/ResourceShowPage';
import StatusBadge from '@/Components/App/StatusBadge';

export default function WarehousesShow({ warehouse, inventory }) {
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
        <ResourceShowPage
            title={warehouse.name}
            description="Warehouse profile and current inventory footprint."
            fields={[
                { label: 'Code', value: warehouse.code },
                { label: 'Status', value: <StatusBadge status={warehouse.status} /> },
                { label: 'Contact', value: warehouse.contact_person ?? '—' },
                { label: 'Phone', value: warehouse.contact_number ?? '—' },
                { label: 'Address', value: warehouse.address ?? '—' },
            ]}
            relatedTitle="Warehouse Inventory"
            relatedColumns={[
                { key: 'product', label: 'Product', render: (row) => row.product?.name },
                { key: 'sku', label: 'SKU', render: (row) => row.product?.sku },
                { key: 'category', label: 'Category', render: (row) => row.product?.category?.name ?? '—' },
                { key: 'brand', label: 'Brand', render: (row) => row.product?.brand?.name ?? '—' },
                { key: 'quantity_on_hand', label: 'Qty' },
                { key: 'reorder_point', label: 'Reorder Point', render: (row) => row.product?.reorder_point ?? 0 },
                { key: 'stock_status', label: 'Stock Status', render: (row) => <StatusBadge status={stockStatus(row)} /> },
            ]}
            relatedRows={inventory}
        />
    );
}
