"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Package,
    ArrowUpRight,
    ArrowDownLeft,
    Settings,
    Store,
    LogOut,
    TrendingUp,
    BarChart3
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useRouter } from "next/navigation";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const navItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Persediaan", href: "/inventory", icon: Package },
    { name: "Pemasukan", href: "/income", icon: ArrowUpRight },
    { name: "Pengeluaran", href: "/expense", icon: ArrowDownLeft },
    { name: "Laporan", href: "/reports", icon: BarChart3 },
    { name: "Pengaturan", href: "/settings", icon: Settings },
];

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const publicPages = ['/login', '/register', '/forgot-password'];
    if (publicPages.includes(pathname)) return null;

    const handleLogout = async () => {
        const res = await fetch('/api/auth/logout', { method: 'POST' });
        if (res.ok) {
            router.push('/login');
            router.refresh();
        }
    };

    return (
        <aside className="w-64 h-full premium-glass border-r-0 flex flex-col p-6 z-20">
            <div className="flex items-center gap-3 mb-10 px-2">
                <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                    <Store className="text-white h-6 w-6" />
                </div>
                <h1 className="text-xl font-bold indigo-gradient-text tracking-tight">WaruAda</h1>
            </div>

            <nav className="flex-1 space-y-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
                                isActive
                                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200"
                                    : "text-slate-600 hover:text-indigo-600 hover:bg-slate-100"
                            )}
                        >
                            <item.icon className={cn(
                                "h-5 w-5 transition-transform group-hover:scale-110",
                                isActive ? "text-white" : "text-slate-400"
                            )} />
                            <span className="font-medium">{item.name}</span>
                            {isActive && (
                                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto space-y-4">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-rose-500 hover:bg-rose-50 transition-all font-medium border border-transparent hover:border-rose-100"
                >
                    <LogOut className="h-5 w-5" /> Keluar
                </button>
                <div className="premium-glass p-4 rounded-2xl bg-indigo-50 border-indigo-100/30">
                    <p className="text-xs text-indigo-600 font-semibold mb-1 uppercase tracking-wider">Premium Mode</p>
                    <p className="text-[10px] text-slate-500 leading-normal">
                        Akses penuh fitur rekapitulasi & laporan otomatis.
                    </p>
                </div>
            </div>
        </aside>
    );
}
