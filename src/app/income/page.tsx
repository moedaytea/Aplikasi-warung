"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/Card";
import { Button, Input } from "@/components/ui/core";
import { Plus, Search, ArrowUpRight, Calendar, ArrowRight } from "lucide-react";

export default function IncomePage() {
    const [transactions, setTransactions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setError(null);
        fetch('/api/transactions')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setTransactions(data.filter((t: any) => t.type === 'income'));
                } else if (data.error) {
                    setError(data.error);
                } else {
                    setError('Format data tidak valid');
                }
                setLoading(false);
            })
            .catch(err => {
                setError('Gagal menghubungkan ke server');
                setLoading(false);
            });
    }, []);

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-1">Pemasukan</h2>
                    <p className="text-slate-600">Catat dan pantau semua uang masuk dari penjualan.</p>
                </div>
                <Button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/20">
                    <Plus className="h-4 w-4" /> Catat Penjualan
                </Button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-emerald-500/5 border-emerald-500/10">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                            <ArrowUpRight className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 uppercase tracking-wider font-bold">Hari Ini</p>
                            <h3 className="text-2xl font-bold text-slate-900">Rp 850,000</h3>
                        </div>
                    </div>
                </Card>
                <Card className="bg-indigo-500/5 border-indigo-500/10">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
                            <Calendar className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 uppercase tracking-wider font-bold">Bulan Ini</p>
                            <h3 className="text-2xl font-bold text-slate-900">Rp 12,450,000</h3>
                        </div>
                    </div>
                </Card>
                <Card className="bg-white border-slate-100">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-slate-100 text-slate-500">
                            <ArrowRight className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 uppercase tracking-wider font-bold">Rata-rata Harian</p>
                            <h3 className="text-2xl font-bold text-slate-900">Rp 415,000</h3>
                        </div>
                    </div>
                </Card>
            </div>

            <Card title="Riwayat Pemasukan" icon={<ArrowUpRight className="h-5 w-5 text-emerald-400" />} className="overflow-hidden p-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 bg-slate-50/50">
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tanggal</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Deskripsi / Barang</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Jumlah</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-500">Memuat data...</td></tr>
                            ) : error ? (
                                <tr>
                                    <td colSpan={4} className="px-6 py-12 text-center">
                                        <p className="text-rose-500 font-medium">{error}</p>
                                        <p className="text-xs text-slate-500 mt-1">Pastikan MySQL XAMPP sudah menyala.</p>
                                    </td>
                                </tr>
                            ) : transactions.length === 0 ? (
                                <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-500">Belum ada data pemasukan.</td></tr>
                            ) : (
                                transactions.map((t) => (
                                    <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 text-sm text-slate-500">
                                            {new Date(t.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div>
                                                <p className="font-semibold text-slate-800">{t.item_name || 'Penjualan Umum'}</p>
                                                <p className="text-xs text-slate-500">{t.description || '-'}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            {t.quantity} x @ Rp {(t.amount / t.quantity).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <p className="font-bold text-emerald-400">Rp {t.amount.toLocaleString()}</p>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
