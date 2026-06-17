import ResourceFormPage from '@/Pages/Shared/ResourceFormPage';

export default function ProductsForm({ product, categories, brands, units, suppliers }) {
    return (
        <ResourceFormPage
            title={product ? 'Edit Product' : 'Create Product'}
            description="Define catalog identity, pricing, and reorder thresholds."
            fields={[
                { name: 'name', label: 'Product Name' },
                { name: 'sku', label: 'SKU' },
                { name: 'barcode', label: 'Barcode' },
                { name: 'category_id', label: 'Category', type: 'select', options: categories.map((item) => ({ value: item.id, label: item.name })) },
                { name: 'brand_id', label: 'Brand', type: 'select', options: brands.map((item) => ({ value: item.id, label: item.name })) },
                { name: 'unit_id', label: 'Unit', type: 'select', options: units.map((item) => ({ value: item.id, label: `${item.name} (${item.abbreviation})` })) },
                { name: 'supplier_id', label: 'Preferred Supplier', type: 'select', options: suppliers.map((item) => ({ value: item.id, label: item.name })) },
                { name: 'cost_price', label: 'Cost Price', type: 'number' },
                { name: 'selling_price', label: 'Selling Price', type: 'number' },
                { name: 'reorder_point', label: 'Reorder Point', type: 'number' },
                { name: 'reorder_quantity', label: 'Reorder Quantity', type: 'number' },
                { name: 'minimum_stock_level', label: 'Minimum Stock Level', type: 'number' },
                { name: 'maximum_stock_level', label: 'Maximum Stock Level', type: 'number' },
                { name: 'image_path', label: 'Product Image URL' },
                { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }, { value: 'discontinued', label: 'Discontinued' }] },
                { name: 'description', label: 'Description', type: 'textarea' },
            ]}
            initialValues={{
                name: product?.name ?? '',
                sku: product?.sku ?? '',
                barcode: product?.barcode ?? '',
                category_id: product?.category_id ?? '',
                brand_id: product?.brand_id ?? '',
                unit_id: product?.unit_id ?? '',
                supplier_id: product?.supplier_id ?? '',
                cost_price: product?.cost_price ?? 0,
                selling_price: product?.selling_price ?? 0,
                reorder_point: product?.reorder_point ?? 0,
                reorder_quantity: product?.reorder_quantity ?? 0,
                minimum_stock_level: product?.minimum_stock_level ?? '',
                maximum_stock_level: product?.maximum_stock_level ?? '',
                image_path: product?.image_path ?? '',
                status: product?.status ?? 'active',
                description: product?.description ?? '',
            }}
            submitLabel={product ? 'Update Product' : 'Create Product'}
            submitMethod={product ? 'put' : 'post'}
            submitUrl={product ? route('products.update', product.id) : route('products.store')}
            confirmWhen={(data) =>
                product && data.status === 'inactive'
                    ? 'Deactivate this product? It will no longer be available for new inventory workflows.'
                    : null
            }
        />
    );
}
