"use client";

import { ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface CardProps {
    children: ReactNode;
    className?: string;
    title?: string;
    icon?: ReactNode;
    description?: string;
}

export function Card({ children, className, title, icon, description }: CardProps) {
    return (
        <div className={cn("premium-glass glow-card rounded-2xl p-6 transition-all duration-500", className)}>
            {(title || icon) && (
                <div className="flex items-center gap-4 mb-6">
                    {icon && (
                        <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                            {icon}
                        </div>
                    )}
                    <div>
                        {title && <h3 className="text-lg font-bold text-slate-900 tracking-tight">{title}</h3>}
                        {description && <p className="text-sm text-slate-500">{description}</p>}
                    </div>
                </div>
            )}
            {children}
        </div>
    );
}

export function StatCard({ title, value, subtext, icon, trend }: {
    title: string;
    value: string | number;
    subtext?: string;
    icon: ReactNode;
    trend?: { value: string, positive: boolean }
}) {
    return (
        <Card className="flex flex-col gap-1">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/10">
                    {icon}
                </div>
                {trend && (
                    <span className={cn(
                        "text-xs font-bold px-2 py-1 rounded-lg",
                        trend.positive ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
                    )}>
                        {trend.value}
                    </span>
                )}
            </div>
            <p className="text-slate-400 text-sm font-medium">{title}</p>
            <div className="flex items-baseline gap-2">
                <h4 className="text-3xl font-bold text-slate-900 tracking-tight">{value}</h4>
            </div>
            {subtext && <p className="text-xs text-slate-500 mt-2">{subtext}</p>}
        </Card>
    );
}
