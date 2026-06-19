import ResourceIndexPage from '@/Pages/Shared/ResourceIndexPage';
import StatusBadge from '@/Components/App/StatusBadge';
import { Link } from '@inertiajs/react';
import { ui } from '@/lib/ui';

export default function UsersIndex({ users, filters }) {
    return (
        <ResourceIndexPage
            title="Users"
            description="Control access, roles, and warehouse visibility."
            createHref={route('users.create')}
            createLabel="Create User"
            filters={filters}
            filterFields={[{ name: 'search', label: 'Search' }]}
            columns={[
                { key: 'name', label: 'User', render: (row) => <Link href={route('users.edit', row.id)} className={ui.link}>{row.name}</Link> },
                { key: 'email', label: 'Email' },
                { key: 'roles', label: 'Role', render: (row) => row.roles?.map((role) => role.name).join(', ') ?? '—' },
                { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
                { key: 'actions', label: 'Actions', render: (row) => <Link href={route('users.edit', row.id)} className={ui.actionLink}>Edit</Link> },
            ]}
            rows={users}
        />
    );
}
