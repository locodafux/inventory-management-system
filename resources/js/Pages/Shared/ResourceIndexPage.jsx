import DataTable from '@/Components/App/DataTable';
import PageHeader from '@/Components/App/PageHeader';
import AppLayout from '@/Layouts/AppLayout';
import { router } from '@inertiajs/react';

export default function ResourceIndexPage({
    title,
    description,
    createHref,
    createLabel,
    filters = {},
    filterFields = [],
    columns,
    rows,
    emptyTitle,
    emptyDescription,
}) {
    function updateFilter(name, value) {
        router.get(
            window.location.pathname,
            { ...filters, [name]: value },
            { preserveState: true, replace: true },
        );
    }

    return (
        <AppLayout>
            <div className="space-y-6">
                <PageHeader
                    title={title}
                    description={description}
                    actionHref={createHref}
                    actionLabel={createLabel}
                />

                {filterFields.length ? (
                    <div className="grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-sm md:grid-cols-4">
                        {filterFields.map((field) => (
                            <label key={field.name} className="text-sm text-slate-300">
                                <span className="mb-2 block text-sm font-medium text-slate-400">
                                    {field.label}
                                </span>
                                {field.type === 'select' ? (
                                    <select
                                        value={filters[field.name] ?? ''}
                                        onChange={(event) => updateFilter(field.name, event.target.value)}
                                        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                    >
                                        <option value="">All</option>
                                        {field.options.map((option) => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                    <input
                                        type={field.type ?? 'text'}
                                        value={filters[field.name] ?? ''}
                                        onChange={(event) => updateFilter(field.name, event.target.value)}
                                        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                    />
                                )}
                            </label>
                        ))}
                    </div>
                ) : null}

                <DataTable
                    columns={columns}
                    rows={rows}
                    emptyTitle={emptyTitle}
                    emptyDescription={emptyDescription}
                />
            </div>
        </AppLayout>
    );
}
