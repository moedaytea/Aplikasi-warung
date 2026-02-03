"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/Card";
import { Button, Input } from "@/components/ui/core";
import { Plus, Search, ArrowDownLeft, Calendar, ArrowRight } from "lucide-react";

export default function ExpensePage() {
    const [transactions, setTransactions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setError(null);
        fetch('/api/transactions')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setTransactions(data.filter((t: any) => t.type === 'expense'));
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
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-1">Pengeluaran</h2>
                    <p className="text-slate-600">Catat semua biaya operasional dan pembelian stok.</p>
                </div>
                <Button variant="danger" className="flex items-center gap-2">
                    <Plus className="h-4 w-4" /> Catat Pengeluaran
                </Button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-rose-500/5 border-rose-500/10">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-rose-500/10 text-rose-400">
                            <ArrowDownLeft className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 uppercase tracking-wider font-bold">Hari Ini</p>
                            <h3 className="text-2xl font-bold text-slate-900">Rp 120,000</h3>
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
                            <h3 className="text-2xl font-bold text-slate-900">Rp 8,120,000</h3>
                        </div>
                    </div>
                </Card>
                <Card className="bg-white/5 border-white/5">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-white/10 text-slate-400">
                            <ArrowRight className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 uppercase tracking-wider font-bold">Kategori Terbanyak</p>
                            <h3 className="text-2xl font-bold text-slate-900">Kulakan Stok</h3>
                        </div>
                    </div>
                </Card>
            </div>

            <Card title="Riwayat Pengeluaran" icon={<ArrowDownLeft className="h-5 w-5 text-rose-400" />} className="overflow-hidden p-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 bg-slate-50/50">
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tanggal</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Deskripsi / Tujuan</th>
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
                                <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-500">Belum ada data pengeluaran.</td></tr>
                            ) : (
                                transactions.map((t) => (
                                    <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 text-sm text-slate-500">
                                            {new Date(t.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div>
                                                <p className="font-semibold text-slate-800">{t.description || 'Pengeluaran Umum'}</p>
                                                <p className="text-xs text-slate-500">{t.item_name ? `Stok: ${t.item_name}` : '-'}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            {t.quantity > 1 ? `${t.quantity} unit` : '-'}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <p className="font-bold text-rose-400">Rp {t.amount.toLocaleString()}</p>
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
