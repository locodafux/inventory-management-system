import ResourceFormPage from '@/Pages/Shared/ResourceFormPage';

export default function SuppliersForm({ supplier }) {
    return (
        <ResourceFormPage
            title={supplier ? 'Edit Supplier' : 'Create Supplier'}
            description="Capture commercial and operational supplier details."
            fields={[
                { name: 'name', label: 'Supplier Name' },
                { name: 'code', label: 'Supplier Code' },
                { name: 'contact_person', label: 'Contact Person' },
                { name: 'email', label: 'Email', type: 'email' },
                { name: 'phone', label: 'Phone' },
                { name: 'payment_terms', label: 'Payment Terms' },
                { name: 'lead_time_days', label: 'Lead Time Days', type: 'number' },
                { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
                { name: 'address', label: 'Address', type: 'textarea' },
                { name: 'notes', label: 'Notes', type: 'textarea' },
            ]}
            initialValues={{
                name: supplier?.name ?? '',
                code: supplier?.code ?? '',
                contact_person: supplier?.contact_person ?? '',
                email: supplier?.email ?? '',
                phone: supplier?.phone ?? '',
                payment_terms: supplier?.payment_terms ?? '',
                lead_time_days: supplier?.lead_time_days ?? '',
                status: supplier?.status ?? 'active',
                address: supplier?.address ?? '',
                notes: supplier?.notes ?? '',
            }}
            submitLabel={supplier ? 'Update Supplier' : 'Create Supplier'}
            submitMethod={supplier ? 'put' : 'post'}
            submitUrl={supplier ? route('suppliers.update', supplier.id) : route('suppliers.store')}
            confirmWhen={(data) =>
                supplier && data.status === 'inactive'
                    ? 'Deactivate this supplier? It will be hidden from future purchasing workflows.'
                    : null
            }
        />
    );
}
