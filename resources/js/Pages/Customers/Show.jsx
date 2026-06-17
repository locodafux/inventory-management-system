import ResourceShowPage from '@/Pages/Shared/ResourceShowPage';
import StatusBadge from '@/Components/App/StatusBadge';

export default function CustomersShow({ customer }) {
    return (
        <ResourceShowPage
            title={customer.name}
            description="Customer profile stored for future sales workflows."
            fields={[
                { label: 'Code', value: customer.code ?? '—' },
                { label: 'Status', value: <StatusBadge status={customer.status} /> },
                { label: 'Email', value: customer.email ?? '—' },
                { label: 'Phone', value: customer.phone ?? '—' },
                { label: 'Billing Address', value: customer.billing_address ?? '—' },
                { label: 'Shipping Address', value: customer.shipping_address ?? '—' },
                { label: 'Notes', value: customer.notes ?? '—' },
            ]}
        />
    );
}
