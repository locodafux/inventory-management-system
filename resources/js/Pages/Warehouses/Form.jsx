import ResourceFormPage from '@/Pages/Shared/ResourceFormPage';

export default function WarehousesForm({ warehouse }) {
    return (
        <ResourceFormPage
            title={warehouse ? 'Edit Warehouse' : 'Create Warehouse'}
            description="Define stock holding locations and operating contacts."
            fields={[
                { name: 'name', label: 'Warehouse Name' },
                { name: 'code', label: 'Warehouse Code' },
                { name: 'contact_person', label: 'Contact Person' },
                { name: 'contact_number', label: 'Contact Number' },
                { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
                { name: 'address', label: 'Address', type: 'textarea' },
            ]}
            initialValues={{
                name: warehouse?.name ?? '',
                code: warehouse?.code ?? '',
                contact_person: warehouse?.contact_person ?? '',
                contact_number: warehouse?.contact_number ?? '',
                status: warehouse?.status ?? 'active',
                address: warehouse?.address ?? '',
            }}
            submitLabel={warehouse ? 'Update Warehouse' : 'Create Warehouse'}
            submitMethod={warehouse ? 'put' : 'post'}
            submitUrl={warehouse ? route('warehouses.update', warehouse.id) : route('warehouses.store')}
            confirmWhen={(data) =>
                warehouse && data.status === 'inactive'
                    ? 'Deactivate this warehouse? It will be blocked from new stock adjustments.'
                    : null
            }
        />
    );
}
