import ResourceShowPage from '@/Pages/Shared/ResourceShowPage';
import StatusBadge from '@/Components/App/StatusBadge';

export default function SuppliersShow({ supplier }) {
    return (
        <ResourceShowPage
            title={supplier.name}
            description="Supplier profile with linked product references."
            fields={[
                { label: 'Code', value: supplier.code ?? '—' },
                { label: 'Status', value: <StatusBadge status={supplier.status} /> },
                { label: 'Email', value: supplier.email ?? '—' },
                { label: 'Phone', value: supplier.phone ?? '—' },
                { label: 'Products', value: supplier.products_count ?? 0 },
                { label: 'Notes', value: supplier.notes ?? '—' },
            ]}
        />
    );
}
