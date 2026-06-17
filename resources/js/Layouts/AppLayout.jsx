import { Link, usePage } from '@inertiajs/react';
import { can } from '@/lib/permissions';

const navigation = [
    { label: 'Dashboard', href: 'dashboard', permission: 'view_dashboard' },
    { label: 'Products', href: 'products.index', permission: 'view_products' },
    { label: 'Inventory', href: 'inventory.index', permission: 'view_inventory' },
    { label: 'Adjustments', href: 'stock-adjustments.index', permission: 'adjust_inventory' },
    { label: 'Movements', href: 'inventory-movements.index', permission: 'view_inventory_movements' },
    { label: 'Warehouses', href: 'warehouses.index', permission: 'view_warehouses' },
    { label: 'Suppliers', href: 'suppliers.index', permission: 'view_suppliers' },
    { label: 'Customers', href: 'customers.index', permission: 'view_customers' },
    { label: 'Categories', href: 'categories.index', permission: 'view_categories' },
    { label: 'Brands', href: 'brands.index', permission: 'view_brands' },
    { label: 'Units', href: 'units.index', permission: 'view_units' },
    { label: 'Users', href: 'users.index', permission: 'view_users' },
    { label: 'Audit Logs', href: 'audit-logs.index', permission: 'view_audit_logs' },
    { label: 'Settings', href: 'settings.edit', permission: 'manage_settings' },
];

export default function AppLayout({ children }) {
    const { auth, flash } = usePage().props;
    const permissions = auth.permissions ?? [];
    const currentRole = (auth.user?.roles ?? []).map((role) => role.name).join(', ');

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">
            <div className="grid min-h-screen lg:grid-cols-[240px_minmax(0,1fr)]">
                <aside className="border-r border-slate-800 bg-slate-950/95 px-5 py-6">
                    <Link href={route('dashboard')} className="block">
                        <p className="text-xs font-medium tracking-[0.18em] text-slate-400">
                            INVENTORY MANAGEMENT
                        </p>
                        <h1 className="mt-2 text-xl font-semibold text-slate-50">
                            Operations Hub
                        </h1>
                    </Link>

                    <div className="mt-8">
                        <p className="mb-3 px-3 text-xs font-medium text-slate-500">
                            Workspace
                        </p>
                        <div className="space-y-1.5">
                            {navigation
                                .filter((item) => can(permissions, item.permission))
                                .map((item) => (
                                    <Link
                                        key={item.href}
                                        href={route(item.href)}
                                        className={`block rounded-xl border px-3.5 py-2.5 text-sm font-medium transition ${
                                            route().current(item.href)
                                                ? 'border-slate-700 bg-slate-800 text-slate-50 shadow-sm'
                                                : 'border-transparent text-slate-400 hover:border-slate-800 hover:bg-slate-900/80 hover:text-slate-100'
                                        }`}
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                        </div>
                    </div>
                </aside>

                <div className="flex min-h-screen flex-col">
                    <header className="border-b border-slate-800 bg-slate-950/80 px-5 py-4 backdrop-blur lg:px-8">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div>
                                <p className="text-xs font-medium text-slate-500">
                                    Signed in as
                                </p>
                                <p className="mt-1 text-sm font-medium text-slate-100">
                                    {auth.user?.name}
                                </p>
                                {currentRole ? <p className="text-sm text-slate-400">{currentRole}</p> : null}
                            </div>
                            <div className="flex items-center gap-3">
                                <Link
                                    href={route('profile.edit')}
                                    className="rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
                                >
                                    Profile
                                </Link>
                                <Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    className="rounded-lg border border-slate-700 bg-transparent px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:border-rose-400/50 hover:bg-rose-500/10 hover:text-rose-100"
                                >
                                    Log Out
                                </Link>
                            </div>
                        </div>
                        {flash.success ? (
                            <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100">
                                {flash.success}
                            </div>
                        ) : null}
                    </header>

                    <main className="flex-1 px-5 py-6 lg:px-8 lg:py-8">
                        <div className="mx-auto max-w-7xl">{children}</div>
                    </main>
                </div>
            </div>
        </div>
    );
}
