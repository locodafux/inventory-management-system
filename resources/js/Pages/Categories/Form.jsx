import ResourceFormPage from '@/Pages/Shared/ResourceFormPage';

export default function CategoriesForm({ category, parentCategories }) {
    return (
        <ResourceFormPage
            title={category ? 'Edit Category' : 'Create Category'}
            description="Keep category trees clean and reusable across products."
            fields={[
                { name: 'name', label: 'Name' },
                { name: 'parent_id', label: 'Parent Category', type: 'select', options: parentCategories.map((item) => ({ value: item.id, label: item.name })) },
                { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
                { name: 'description', label: 'Description', type: 'textarea' },
            ]}
            initialValues={{
                name: category?.name ?? '',
                parent_id: category?.parent_id ?? '',
                status: category?.status ?? 'active',
                description: category?.description ?? '',
            }}
            submitLabel={category ? 'Update Category' : 'Create Category'}
            submitMethod={category ? 'put' : 'post'}
            submitUrl={category ? route('categories.update', category.id) : route('categories.store')}
            confirmWhen={(data) =>
                category && data.status === 'inactive'
                    ? 'Deactivate this category? It will be hidden from new product selection.'
                    : null
            }
        />
    );
}
