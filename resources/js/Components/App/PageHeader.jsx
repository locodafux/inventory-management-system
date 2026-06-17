import { Link } from '@inertiajs/react';

export default function PageHeader({
    title,
    description,
    actionHref,
    actionLabel,
}) {
    return (
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
                <h1 className="text-3xl font-semibold text-slate-50">
                    {title}
                </h1>
                {description ? (
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                        {description}
                    </p>
                ) : null}
            </div>

            {actionHref && actionLabel ? (
                <Link
                    href={actionHref}
                    className="inline-flex items-center justify-center rounded-lg border border-blue-500 bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-400"
                >
                    {actionLabel}
                </Link>
            ) : null}
        </div>
    );
}
