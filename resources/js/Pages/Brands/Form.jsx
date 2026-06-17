import ResourceFormPage from '@/Pages/Shared/ResourceFormPage';

export default function BrandsForm({ brand }) {
    return (
        <ResourceFormPage
            title={brand ? 'Edit Brand' : 'Create Brand'}
            description="Keep brand naming consistent across the catalog."
            fields={[
                { name: 'name', label: 'Name' },
                { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
                { name: 'description', label: 'Description', type: 'textarea' },
            ]}
            initialValues={{
                name: brand?.name ?? '',
                status: brand?.status ?? 'active',
                description: brand?.description ?? '',
            }}
            submitLabel={brand ? 'Update Brand' : 'Create Brand'}
            submitMethod={brand ? 'put' : 'post'}
            submitUrl={brand ? route('brands.update', brand.id) : route('brands.store')}
            confirmWhen={(data) =>
                brand && data.status === 'inactive'
                    ? 'Deactivate this brand? It will be hidden from new product selection.'
                    : null
            }
        />
    );
}
