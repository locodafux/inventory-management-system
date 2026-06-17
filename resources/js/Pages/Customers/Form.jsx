import ResourceFormPage from '@/Pages/Shared/ResourceFormPage';

export default function CustomersForm({ customer }) {
    return (
        <ResourceFormPage
            title={customer ? 'Edit Customer' : 'Create Customer'}
            description="Store the minimum customer profile needed for Phase 1."
            fields={[
                { name: 'name', label: 'Customer Name' },
                { name: 'code', label: 'Customer Code' },
                { name: 'contact_person', label: 'Contact Person' },
                { name: 'email', label: 'Email', type: 'email' },
                { name: 'phone', label: 'Phone' },
                { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
                { name: 'billing_address', label: 'Billing Address', type: 'textarea' },
                { name: 'shipping_address', label: 'Shipping Address', type: 'textarea' },
                { name: 'notes', label: 'Notes', type: 'textarea' },
            ]}
            initialValues={{
                name: customer?.name ?? '',
                code: customer?.code ?? '',
                contact_person: customer?.contact_person ?? '',
                email: customer?.email ?? '',
                phone: customer?.phone ?? '',
                status: customer?.status ?? 'active',
                billing_address: customer?.billing_address ?? '',
                shipping_address: customer?.shipping_address ?? '',
                notes: customer?.notes ?? '',
            }}
            submitLabel={customer ? 'Update Customer' : 'Create Customer'}
            submitMethod={customer ? 'put' : 'post'}
            submitUrl={customer ? route('customers.update', customer.id) : route('customers.store')}
            confirmWhen={(data) =>
                customer && data.status === 'inactive'
                    ? 'Deactivate this customer? It will be hidden from future sales workflows.'
                    : null
            }
        />
    );
}
