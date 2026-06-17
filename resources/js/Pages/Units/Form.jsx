import ResourceFormPage from '@/Pages/Shared/ResourceFormPage';

export default function UnitsForm({ unit }) {
    return (
        <ResourceFormPage
            title={unit ? 'Edit Unit' : 'Create Unit'}
            description="Phase 1 units are simple and ready for later conversion logic."
            fields={[
                { name: 'name', label: 'Name' },
                { name: 'abbreviation', label: 'Abbreviation' },
                { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
                { name: 'description', label: 'Description', type: 'textarea' },
            ]}
            initialValues={{
                name: unit?.name ?? '',
                abbreviation: unit?.abbreviation ?? '',
                status: unit?.status ?? 'active',
                description: unit?.description ?? '',
            }}
            submitLabel={unit ? 'Update Unit' : 'Create Unit'}
            submitMethod={unit ? 'put' : 'post'}
            submitUrl={unit ? route('units.update', unit.id) : route('units.store')}
            confirmWhen={(data) =>
                unit && data.status === 'inactive'
                    ? 'Deactivate this unit? It will be hidden from new product selection.'
                    : null
            }
        />
    );
}
