import { Link } from '@inertiajs/react';

export default function Pagination({ links = [] }) {
    if (links.length <= 3) {
        return null;
    }

    return (
        <div className="flex flex-wrap gap-2">
            {links.map((link) => (
                <Link
                    key={`${link.label}-${link.url}`}
                    href={link.url ?? '#'}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${
                        link.active
                            ? 'border-blue-500 bg-blue-500 text-white'
                            : 'border-slate-700 bg-slate-900 text-slate-300'
                    } ${!link.url ? 'pointer-events-none opacity-40' : 'hover:border-slate-600 hover:bg-slate-800 hover:text-slate-100'}`}
                />
            ))}
        </div>
    );
}
