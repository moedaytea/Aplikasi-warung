"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/Card";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area,
    Legend
} from "recharts";
import {
    Calendar,
    TrendingUp,
    TrendingDown,
    DollarSign,
    Loader2,
    BarChart3,
    ArrowUpRight,
    ArrowDownLeft,
    Download
} from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function ReportsPage() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [view, setView] = useState<'daily' | 'monthly'>('daily');

    useEffect(() => {
        fetch('/api/reports')
            .then(res => res.json())
            .then(json => {
                setData(json);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const handleExportPDF = () => {
        const doc = new jsPDF();
        const title = view === 'daily' ? 'Laporan Transaksi Harian' : 'Laporan Transaksi Bulanan';
        const fileName = view === 'daily' ? `laporan-harian-${new Date().toISOString().split('T')[0]}.pdf` : `laporan-bulanan-${new Date().toISOString().split('T')[0]}.pdf`;

        // Logo/Header
        doc.setFontSize(22);
        doc.setTextColor(79, 70, 229); // Indigo-600
        doc.text('WaruAda', 14, 20);

        doc.setFontSize(16);
        doc.setTextColor(30, 41, 59); // Slate-800
        doc.text(title, 14, 30);

        doc.setFontSize(10);
        doc.setTextColor(100, 116, 139); // Slate-500
        doc.text(`Dicetak pada: ${new Date().toLocaleString('id-ID')}`, 14, 37);

        const tableData = chartData.map((item: any) => [
            view === 'daily'
                ? new Date(item.label).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
                : new Date(item.label + '-01').toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }),
            `Rp ${item.income.toLocaleString()}`,
            `Rp ${item.expense.toLocaleString()}`,
            `Rp ${(item.income - item.expense).toLocaleString()}`
        ]);

        autoTable(doc, {
            startY: 45,
            head: [['Tanggal', 'Pemasukan', 'Pengeluaran', 'Saldo']],
            body: tableData,
            theme: 'striped',
            headStyles: { fillColor: [79, 70, 229] },
            styles: { fontSize: 10, cellPadding: 4 },
            columnStyles: {
                3: { halign: 'right', fontStyle: 'bold' }
            }
        });

        doc.save(fileName);
    };

    if (loading) return (
        <div className="flex items-center justify-center h-[70vh]">
            <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-12 w-12 border-indigo-500 text-indigo-500 animate-spin" />
                <p className="text-slate-500 font-medium font-inter">Menyusun laporan keuangan...</p>
            </div>
        </div>
    );

    const chartData = view === 'daily' ? data?.daily : data?.monthly;

    return (
        <div className="space-y-8 animate-in fade-in duration-700 pb-12">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="h-1 w-8 bg-indigo-600 rounded-full" />
                        <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Analitik & Wawasan</span>
                    </div>
                    <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">Laporan Keuangan</h2>
                    <p className="text-slate-500 text-lg">Pantau arus kas harian dan bulanan warung Anda secara detail.</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex p-1 bg-slate-100 rounded-2xl border border-slate-200">
                        <button
                            onClick={() => setView('daily')}
                            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${view === 'daily' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            Harian
                        </button>
                        <button
                            onClick={() => setView('monthly')}
                            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${view === 'monthly' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            Bulanan
                        </button>
                    </div>
                    <button
                        onClick={handleExportPDF}
                        className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all font-bold text-sm shadow-sm"
                    >
                        <Download className="h-4 w-4" />
                        <span className="hidden md:inline">Unduh PDF</span>
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Chart */}
                <Card className="lg:col-span-2 p-8" title={`Grafik ${view === 'daily' ? '30 Hari Terakhir' : '12 Bulan Terakhir'}`} icon={<BarChart3 className="h-5 w-5 text-indigo-500" />}>
                    <div className="h-[400px] w-full mt-6">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="label"
                                    stroke="#94a3b8"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(val) => view === 'daily' ? val.split('-').slice(1).reverse().join('/') : val}
                                />
                                <YAxis
                                    stroke="#94a3b8"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(val) => `Rp ${val / 1000}k`}
                                />
                                <Tooltip
                                    contentStyle={{
                                        borderRadius: '16px',
                                        border: 'none',
                                        boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                                        padding: '12px 16px'
                                    }}
                                    formatter={(val: any) => [`Rp ${val.toLocaleString()}`, '']}
                                />
                                <Legend verticalAlign="top" height={36} />
                                <Area
                                    name="Pemasukan"
                                    type="monotone"
                                    dataKey="income"
                                    stroke="#10b981"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorIncome)"
                                />
                                <Area
                                    name="Pengeluaran"
                                    type="monotone"
                                    dataKey="expense"
                                    stroke="#f43f5e"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorExpense)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Side Stats */}
                <div className="space-y-8">
                    <Card title="Peringkat Penjualan" icon={<TrendingUp className="h-5 w-5 text-emerald-500" />}>
                        <div className="space-y-6 mt-4">
                            {data?.topItems?.map((item: any, i: number) => (
                                <div key={i} className="flex flex-col gap-2">
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <p className="text-sm font-bold text-slate-800">{item.name}</p>
                                            <p className="text-xs text-slate-500">{item.total_sold} unit terjual</p>
                                        </div>
                                        <p className="text-sm font-extrabold text-indigo-600">Rp {item.revenue.toLocaleString()}</p>
                                    </div>
                                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-indigo-500 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.4)]"
                                            style={{ width: `${Math.min((item.total_sold / data.topItems[0].total_sold) * 100, 100)}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <div className="grid grid-cols-1 gap-6">
                        <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-600 to-indigo-800 text-white shadow-xl shadow-indigo-200">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 rounded-xl bg-white/20 backdrop-blur-sm">
                                    <DollarSign className="h-5 w-5" />
                                </div>
                                <span className="text-sm font-bold opacity-80">Estimasi Margin</span>
                            </div>
                            <h3 className="text-3xl font-black mb-1">
                                Rp {(data?.daily?.reduce((acc: number, cur: any) => acc + (cur.income - cur.expense), 0)).toLocaleString()}
                            </h3>
                            <p className="text-xs opacity-70">Keuntungan bersih 30 hari terakhir</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Daily Breakdown Table */}
            <Card title="Rincian Transaksi Terakhir" icon={<Calendar className="h-5 w-5 text-slate-500" />}>
                <div className="overflow-x-auto mt-4">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-100">
                                <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Tanggal</th>
                                <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Pemasukan</th>
                                <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Pengeluaran</th>
                                <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Saldo Harian</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {data?.daily && [...data.daily].reverse().slice(0, 10).map((day: any, i: number) => (
                                <tr key={i} className="group">
                                    <td className="py-4 text-sm font-bold text-slate-700">{new Date(day.label).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</td>
                                    <td className="py-4 text-sm font-bold text-emerald-600">Rp {day.income.toLocaleString()}</td>
                                    <td className="py-4 text-sm font-bold text-rose-500">Rp {day.expense.toLocaleString()}</td>
                                    <td className="py-4 text-sm font-black text-slate-900 text-right">
                                        <span className={day.income - day.expense >= 0 ? "text-slate-900" : "text-rose-600"}>
                                            Rp {(day.income - day.expense).toLocaleString()}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
