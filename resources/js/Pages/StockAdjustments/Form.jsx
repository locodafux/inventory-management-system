import ResourceFormPage from '@/Pages/Shared/ResourceFormPage';

export default function StockAdjustmentsForm({ adjustment, warehouses, products, adjustmentTypes }) {
    return (
        <ResourceFormPage
            title={adjustment ? 'Edit Adjustment' : 'Create Adjustment'}
            description="Create draft or posted manual stock corrections."
            fields={[
                { name: 'warehouse_id', label: 'Warehouse', type: 'select', options: warehouses.map((item) => ({ value: item.id, label: item.name })) },
                { name: 'product_id', label: 'Product', type: 'select', options: products.map((item) => ({ value: item.id, label: `${item.name} (${item.sku})` })) },
                { name: 'type', label: 'Adjustment Type', type: 'select', options: adjustmentTypes.map((item) => ({ value: item.value, label: item.label })) },
                { name: 'quantity', label: 'Quantity', type: 'number' },
                { name: 'status', label: 'Status', type: 'select', options: [{ value: 'draft', label: 'Draft' }, { value: 'posted', label: 'Posted' }] },
                { name: 'reason', label: 'Reason', type: 'textarea' },
                { name: 'notes', label: 'Notes', type: 'textarea' },
            ]}
            initialValues={{
                warehouse_id: adjustment?.warehouse_id ?? '',
                product_id: adjustment?.product_id ?? '',
                type: adjustment?.type ?? 'opening_balance',
                quantity: adjustment?.quantity ?? 0,
                status: adjustment?.status ?? 'draft',
                reason: adjustment?.reason ?? '',
                notes: adjustment?.notes ?? '',
            }}
            submitLabel={adjustment ? 'Update Adjustment' : 'Create Adjustment'}
            submitMethod={adjustment ? 'put' : 'post'}
            submitUrl={adjustment ? route('stock-adjustments.update', adjustment.id) : route('stock-adjustments.store')}
            confirmWhen={(data) =>
                data.status === 'posted'
                    ? 'Post this stock adjustment now? This will update inventory and create movement history.'
                    : null
            }
        />
    );
}
