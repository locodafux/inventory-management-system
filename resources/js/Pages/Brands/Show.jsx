import ResourceShowPage from '@/Pages/Shared/ResourceShowPage';
import StatusBadge from '@/Components/App/StatusBadge';

export default function BrandsShow({ brand }) {
    return (
        <ResourceShowPage
            title={brand.name}
            description="Brand profile and current product usage."
            fields={[
                { label: 'Status', value: <StatusBadge status={brand.status} /> },
                { label: 'Products', value: brand.products_count ?? 0 },
                { label: 'Description', value: brand.description ?? '—' },
            ]}
        />
    );
}
