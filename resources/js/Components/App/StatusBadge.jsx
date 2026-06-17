export default function StatusBadge({ status }) {
    const normalized = String(status ?? '').toLowerCase();
    const label = String(status ?? '')
        .replaceAll('_', ' ')
        .replace(/\b\w/g, (character) => character.toUpperCase());

    const styles = {
        active: 'bg-emerald-500/10 text-emerald-300 ring-emerald-500/20',
        inactive: 'bg-slate-500/15 text-slate-300 ring-slate-500/20',
        discontinued: 'bg-rose-500/10 text-rose-300 ring-rose-500/20',
        draft: 'bg-amber-500/10 text-amber-300 ring-amber-500/20',
        posted: 'bg-blue-500/10 text-blue-300 ring-blue-500/20',
        cancelled: 'bg-rose-500/10 text-rose-300 ring-rose-500/20',
        low_stock: 'bg-amber-500/10 text-amber-300 ring-amber-500/20',
        out_of_stock: 'bg-rose-500/10 text-rose-300 ring-rose-500/20',
        in_stock: 'bg-emerald-500/10 text-emerald-300 ring-emerald-500/20',
    };

    return (
        <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${styles[normalized] ?? 'bg-slate-500/15 text-slate-200 ring-slate-500/20'}`}
        >
            {label}
        </span>
    );
}
