import DataTable from '@/Components/App/DataTable';
import PageHeader from '@/Components/App/PageHeader';
import AppLayout from '@/Layouts/AppLayout';

export default function ResourceShowPage({
    title,
    description,
    fields = [],
    relatedTitle,
    relatedColumns,
    relatedRows,
}) {
    return (
        <AppLayout>
            <div className="space-y-6">
                <PageHeader title={title} description={description} />

                <section className="grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/75 p-6 shadow-sm md:grid-cols-2">
                    {fields.map((field) => (
                        <div key={field.label}>
                            <p className="text-sm font-medium text-slate-400">
                                {field.label}
                            </p>
                            <div className="mt-2 text-sm text-slate-100">{field.value}</div>
                        </div>
                    ))}
                </section>

                {relatedColumns ? (
                    <section className="space-y-4">
                        <h2 className="text-xl font-semibold text-slate-50">
                            {relatedTitle}
                        </h2>
                        <DataTable columns={relatedColumns} rows={relatedRows} />
                    </section>
                ) : null}
            </div>
        </AppLayout>
    );
}
