import ResourceShowPage from '@/Pages/Shared/ResourceShowPage';
import StatusBadge from '@/Components/App/StatusBadge';

export default function CategoriesShow({ category }) {
    return (
        <ResourceShowPage
            title={category.name}
            description="Category profile and current product usage."
            fields={[
                { label: 'Parent Category', value: category.parent?.name ?? '—' },
                { label: 'Status', value: <StatusBadge status={category.status} /> },
                { label: 'Products', value: category.products_count ?? 0 },
                { label: 'Description', value: category.description ?? '—' },
            ]}
        />
    );
}
