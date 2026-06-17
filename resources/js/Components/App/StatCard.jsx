export default function StatCard({ label, value, tone = 'default' }) {
    const accents = {
        default: 'border-slate-800 text-slate-50',
        alert: 'border-amber-500/30 text-slate-50',
        danger: 'border-rose-500/30 text-slate-50',
    };

    return (
        <article
            className={`overflow-hidden rounded-2xl border bg-slate-900/75 p-5 shadow-sm ${accents[tone] ?? accents.default}`}
        >
            <p className="text-sm font-medium text-slate-400">
                {label}
            </p>
            <p className="mt-4 text-3xl font-semibold tracking-tight">{value}</p>
        </article>
    );
}
