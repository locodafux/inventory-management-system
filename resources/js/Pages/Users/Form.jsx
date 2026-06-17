import ResourceFormPage from '@/Pages/Shared/ResourceFormPage';

export default function UsersForm({ userRecord, roles, warehouses }) {
    return (
        <ResourceFormPage
            title={userRecord ? 'Edit User' : 'Create User'}
            description="Assign roles and warehouse visibility to each user."
            fields={[
                { name: 'name', label: 'Name' },
                { name: 'email', label: 'Email', type: 'email' },
                { name: 'password', label: 'Password', type: 'password' },
                { name: 'password_confirmation', label: 'Confirm Password', type: 'password' },
                { name: 'role', label: 'Role', type: 'select', options: roles.map((role) => ({ value: role, label: role })) },
                { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
                { name: 'warehouse_ids', label: 'Warehouse Access', type: 'select', multiple: true, options: warehouses.map((item) => ({ value: item.id, label: item.name })) },
            ]}
            initialValues={{
                name: userRecord?.name ?? '',
                email: userRecord?.email ?? '',
                password: '',
                password_confirmation: '',
                role: userRecord?.roles?.[0]?.name ?? 'warehouse-staff',
                status: userRecord?.status ?? 'active',
                warehouse_ids: userRecord?.warehouses?.map((item) => item.id) ?? [],
            }}
            submitLabel={userRecord ? 'Update User' : 'Create User'}
            submitMethod={userRecord ? 'put' : 'post'}
            submitUrl={userRecord ? route('users.update', userRecord.id) : route('users.store')}
            confirmWhen={(data) =>
                userRecord && data.status === 'inactive'
                    ? 'Deactivate this user? They will no longer be able to log in.'
                    : null
            }
        />
    );
}
