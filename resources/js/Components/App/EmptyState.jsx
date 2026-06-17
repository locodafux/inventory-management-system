export default function EmptyState({ title, description }) {
    return (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/70 px-6 py-14 text-center shadow-sm">
            <p className="text-sm font-medium text-slate-400">
                No records yet
            </p>
            <h3 className="mt-2 text-xl font-semibold text-slate-50">{title}</h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-400">
                {description}
            </p>
        </div>
    );
}
