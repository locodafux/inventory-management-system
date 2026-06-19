import { cn } from '@/lib/ui';
import { Link } from '@inertiajs/react';

export default function ResponsiveNavLink({
    active = false,
    className = '',
    children,
    ...props
}) {
    return (
        <Link
            {...props}
            className={cn(
                'flex w-full items-start border-l-4 py-2 pe-4 ps-3 text-base font-medium transition focus:outline-none',
                active
                    ? 'border-blue-500 bg-blue-50 text-blue-700 focus:border-blue-600 focus:bg-blue-100 focus:text-blue-800 dark:border-blue-400 dark:bg-blue-500/10 dark:text-blue-200 dark:focus:border-blue-300 dark:focus:bg-blue-500/20 dark:focus:text-blue-100'
                    : 'border-transparent text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-800 focus:border-slate-300 focus:bg-slate-50 focus:text-slate-800 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-900 dark:hover:text-slate-100 dark:focus:border-slate-700 dark:focus:bg-slate-900 dark:focus:text-slate-100',
                className,
            )}
        >
            {children}
        </Link>
    );
}
