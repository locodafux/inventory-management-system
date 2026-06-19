export function cn(...classes) {
    return classes.filter(Boolean).join(' ');
}

export const ui = {
    pageTitle: 'text-3xl font-semibold tracking-tight text-slate-950 dark:text-slate-50 sm:text-[2rem]',
    sectionTitle:
        'text-lg font-semibold tracking-tight text-slate-950 dark:text-slate-50 sm:text-xl',
    bodyText: 'text-sm leading-6 text-slate-600 dark:text-slate-400',
    mutedText: 'text-sm text-slate-500 dark:text-slate-400',
    sectionLabel: 'text-xs font-semibold text-slate-500 dark:text-slate-400',
    label: 'block text-sm font-medium text-slate-700 dark:text-slate-300',
    card: 'rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none',
    cardSubtle:
        'rounded-2xl border border-slate-200/80 bg-slate-50/70 shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-none',
    input: 'block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm shadow-slate-200/40 placeholder:text-slate-400 transition focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:shadow-none dark:placeholder:text-slate-500 dark:focus:border-blue-400 dark:focus:ring-blue-500/20',
    checkbox:
        'rounded border-slate-300 bg-white text-blue-600 shadow-sm focus:ring-2 focus:ring-blue-500/30 dark:border-slate-600 dark:bg-slate-950 dark:text-blue-400 dark:focus:ring-blue-400/40',
    link: 'font-medium text-blue-600 transition hover:text-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:ring-offset-2 focus:ring-offset-white dark:text-blue-300 dark:hover:text-blue-200 dark:focus:ring-offset-slate-950',
    tableLink:
        'font-medium text-slate-900 transition hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:ring-offset-2 focus:ring-offset-white dark:text-slate-100 dark:hover:text-blue-300 dark:focus:ring-offset-slate-950',
    actionLink:
        'text-sm font-medium text-slate-600 transition hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:ring-offset-2 focus:ring-offset-white dark:text-slate-300 dark:hover:text-slate-100 dark:focus:ring-offset-slate-950',
    primaryButton:
        'inline-flex min-h-11 items-center justify-center rounded-xl border border-blue-600 bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:border-blue-500 hover:bg-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:ring-offset-2 focus:ring-offset-white active:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 dark:border-blue-500 dark:bg-blue-500 dark:hover:border-blue-400 dark:hover:bg-blue-400 dark:focus:ring-blue-500/30 dark:focus:ring-offset-slate-950 dark:active:bg-blue-600',
    secondaryButton:
        'inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm shadow-slate-200/40 transition hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-300/40 focus:ring-offset-2 focus:ring-offset-white disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:shadow-none dark:hover:border-slate-600 dark:hover:bg-slate-800 dark:focus:ring-slate-700/60 dark:focus:ring-offset-slate-950',
    dangerButton:
        'inline-flex min-h-11 items-center justify-center rounded-xl border border-rose-600 bg-rose-600 px-4 py-2.5 text-sm font-medium text-white transition hover:border-rose-500 hover:bg-rose-500 focus:outline-none focus:ring-4 focus:ring-rose-500/20 focus:ring-offset-2 focus:ring-offset-white active:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60 dark:border-rose-500 dark:bg-rose-500 dark:hover:border-rose-400 dark:hover:bg-rose-400 dark:focus:ring-rose-500/30 dark:focus:ring-offset-slate-950 dark:active:bg-rose-600',
};
