import ResourceShowPage from '@/Pages/Shared/ResourceShowPage';
import StatusBadge from '@/Components/App/StatusBadge';

export default function UnitsShow({ unit }) {
    return (
        <ResourceShowPage
            title={unit.name}
            description="Measurement unit profile and product usage."
            fields={[
                { label: 'Abbreviation', value: unit.abbreviation },
                { label: 'Status', value: <StatusBadge status={unit.status} /> },
                { label: 'Products', value: unit.products_count ?? 0 },
                { label: 'Description', value: unit.description ?? '—' },
            ]}
        />
    );
}
