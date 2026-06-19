import { cn } from '@/lib/ui';
import { Link } from '@inertiajs/react';

export default function NavLink({
    active = false,
    className = '',
    children,
    ...props
}) {
    return (
        <Link
            {...props}
            className={cn(
                'inline-flex items-center border-b-2 px-1 pt-1 text-sm font-medium leading-5 transition focus:outline-none',
                active
                    ? 'border-blue-500 text-slate-950 focus:border-blue-600 dark:border-blue-400 dark:text-slate-50'
                    : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 focus:border-slate-300 focus:text-slate-700 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-200 dark:focus:border-slate-700 dark:focus:text-slate-200',
                className,
            )}
        >
            {children}
        </Link>
    );
}
