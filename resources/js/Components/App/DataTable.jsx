import EmptyState from '@/Components/App/EmptyState';
import Pagination from '@/Components/App/Pagination';

export default function DataTable({
    columns,
    rows,
    links,
    emptyTitle = 'Nothing to show yet',
    emptyDescription = 'Records will appear here once data is available.',
}) {
    const data = rows?.data ?? rows ?? [];

    if (!data.length) {
        return (
            <EmptyState
                title={emptyTitle}
                description={emptyDescription}
            />
        );
    }

    return (
        <div className="space-y-4">
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 shadow-sm">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-800 text-sm">
                        <thead className="bg-slate-900/95">
                            <tr>
                                {columns.map((column) => (
                                    <th
                                        key={column.key}
                                        className="px-4 py-3.5 text-left text-xs font-medium text-slate-400"
                                    >
                                        {column.label}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/80">
                            {data.map((row) => (
                                <tr key={row.id} className="align-top transition hover:bg-slate-800/40">
                                    {columns.map((column) => (
                                        <td
                                            key={column.key}
                                            className="px-4 py-3.5 text-slate-200"
                                        >
                                            {column.render ? column.render(row) : row[column.key]}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            <Pagination links={links ?? rows?.links} />
        </div>
    );
}
