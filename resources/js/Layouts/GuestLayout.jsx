import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

const defaultBenefits = [
    'Track stock levels in real time',
    'Manage suppliers and customers',
    'Monitor warehouse movements',
];

export default function GuestLayout({
    children,
    title = 'Welcome back',
    subtitle = 'Access your inventory workspace.',
    cardTitle,
    cardSubtitle,
    footer,
    showBenefits = true,
}) {
    return (
        <div className="min-h-screen bg-slate-950 px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl overflow-hidden rounded-[28px] border border-slate-800 bg-slate-900/70 shadow-[0_32px_80px_rgba(2,6,23,0.45)] backdrop-blur lg:grid-cols-[1.1fr_0.9fr]">
                <section className="relative flex flex-col justify-between overflow-hidden border-b border-slate-800 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_35%),linear-gradient(180deg,rgba(15,23,42,0.96),rgba(2,6,23,0.98))] p-8 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(148,163,184,0.08)_0%,transparent_38%,transparent_62%,rgba(148,163,184,0.04)_100%)]" />
                    <div className="relative">
                        <Link href="/" className="inline-flex items-center gap-4">
                            <ApplicationLogo className="h-12 w-12" />
                            <div>
                                <p className="text-xs font-medium tracking-[0.16em] text-slate-400">
                                    INVENTORY MANAGEMENT SYSTEM
                                </p>
                                <p className="mt-1 text-base font-semibold text-slate-50">
                                    Operations workspace
                                </p>
                            </div>
                        </Link>

                        <div className="mt-12 max-w-xl">
                            <h1 className="text-3xl font-semibold leading-tight text-slate-50 sm:text-4xl">
                                {title}
                            </h1>
                            <p className="mt-4 text-base leading-7 text-slate-300">
                                {subtitle}
                            </p>
                        </div>
                    </div>

                    {showBenefits ? (
                        <div className="relative mt-10 grid gap-3 sm:grid-cols-3 lg:mt-16 lg:grid-cols-1">
                            {defaultBenefits.map((benefit) => (
                                <div
                                    key={benefit}
                                    className="rounded-2xl border border-slate-700/80 bg-slate-900/70 px-4 py-4 text-sm text-slate-200 shadow-sm"
                                >
                                    <div className="mb-3 h-2 w-12 rounded-full bg-blue-500/80" />
                                    {benefit}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="relative mt-10 text-sm leading-6 text-slate-400 lg:mt-16">
                            Secure access for your inventory workspace.
                        </div>
                    )}
                </section>

                <section className="flex items-center justify-center p-5 sm:p-8 lg:p-12">
                    <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-sm sm:p-8">
                        {cardTitle ? (
                            <header className="mb-8">
                                <h2 className="text-2xl font-semibold text-slate-50">
                                    {cardTitle}
                                </h2>
                                {cardSubtitle ? (
                                    <p className="mt-2 text-sm leading-6 text-slate-400">
                                        {cardSubtitle}
                                    </p>
                                ) : null}
                            </header>
                        ) : null}

                        {children}

                        {footer ? (
                            <div className="mt-6 border-t border-slate-800 pt-5 text-sm text-slate-400">
                                {footer}
                            </div>
                        ) : null}
                    </div>
                </section>
            </div>
        </div>
    );
}
