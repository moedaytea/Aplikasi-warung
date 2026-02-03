"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/Card";
import { Button, Input } from "@/components/ui/core";
import { Plus, Search, Filter, Package, AlertCircle, Trash2, Edit2, X, Barcode } from "lucide-react";
import BarcodeScanner from "@/components/BarcodeScanner";

export default function InventoryPage() {
    const [items, setItems] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<any>(null);
    const [isScannerOpen, setIsScannerOpen] = useState(false);
    const [scannedBarcode, setScannedBarcode] = useState("");

    const fetchItems = () => {
        setLoading(true);
        setError(null);
        fetch('/api/inventory')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setItems(data);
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
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleDelete = async (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus barang ini?')) {
            const res = await fetch(`/api/inventory/${id}`, { method: 'DELETE' });
            if (res.ok) fetchItems();
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-1">Persediaan Barang</h2>
                    <p className="text-slate-600">Kelola stok dan harga barang di warung Anda.</p>
                </div>
                <Button onClick={() => { setEditingItem(null); setScannedBarcode(""); setIsModalOpen(true); }} className="flex items-center gap-2">
                    <Plus className="h-4 w-4" /> Tambah Barang
                </Button>
            </header>

            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <Input placeholder="Cari nama barang atau SKU..." className="pl-12" />
                </div>
                <Button variant="outline" className="flex items-center gap-2">
                    <Filter className="h-4 w-4" /> Filter
                </Button>
            </div>

            <Card className="overflow-hidden p-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 bg-slate-50/50">
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Barang</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Kategori</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Stok</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Harga Beli</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Harga Jual</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-slate-500">Memuat data...</td>
                                </tr>
                            ) : error ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center">
                                        <div className="flex flex-col items-center gap-3 text-rose-500">
                                            <AlertCircle className="h-10 w-10 opacity-50" />
                                            <p>{error}</p>
                                            <p className="text-xs text-slate-500">Pastikan MySQL XAMPP sudah menyala dan database sudah dibuat.</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : items.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center">
                                        <div className="flex flex-col items-center gap-3 text-slate-500">
                                            <Package className="h-12 w-12 opacity-20" />
                                            <p>Belum ada barang di persediaan.</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                items.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div>
                                                <p className="font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">{item.name}</p>
                                                <div className="flex gap-2 text-[10px] text-slate-500 font-mono">
                                                    <span>SKU: {item.sku || '-'}</span>
                                                    {item.barcode && <span>BC: {item.barcode}</span>}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-600 text-xs font-medium border border-indigo-100">
                                                {item.category || 'Umum'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className={item.stock < 5 ? "text-rose-600 font-bold" : "text-slate-700 font-medium"}>
                                                    {item.stock}
                                                </span>
                                                {item.stock < 5 && <AlertCircle className="h-3 w-3 text-rose-500" />}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600">Rp {item.purchase_price.toLocaleString()}</td>
                                        <td className="px-6 py-4 text-sm font-bold text-emerald-600">Rp {item.selling_price.toLocaleString()}</td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => { setEditingItem(item); setScannedBarcode(""); setIsModalOpen(true); }}
                                                    className="p-2 rounded-lg hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-all"
                                                >
                                                    <Edit2 className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="p-2 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-all"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 drop-shadow-2xl">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
                    <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in duration-300">
                        <div className="p-8">
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-2xl font-bold text-slate-900">{editingItem ? 'Edit Barang' : 'Tambah Barang Baru'}</h3>
                                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full">
                                    <X className="h-6 w-6 text-slate-400" />
                                </button>
                            </div>

                            <form onSubmit={async (e) => {
                                e.preventDefault();
                                const formData = new FormData(e.currentTarget);
                                const payload = Object.fromEntries(formData.entries());

                                const url = editingItem ? `/api/inventory/${editingItem.id}` : '/api/inventory';
                                const method = editingItem ? 'PUT' : 'POST';

                                const res = await fetch(url, {
                                    method,
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify(payload),
                                });

                                if (res.ok) {
                                    setIsModalOpen(false);
                                    fetchItems();
                                }
                            }} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Nama Barang</label>
                                    <Input name="name" defaultValue={editingItem?.name} required placeholder="Contoh: Sabun Mandi" />
                                </div>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Barcode</label>
                                        <div className="flex gap-2">
                                            <Input name="barcode" defaultValue={scannedBarcode || editingItem?.barcode} placeholder="Scan atau input barcode manual" />
                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={() => setIsScannerOpen(true)}
                                                className="px-3"
                                            >
                                                <Barcode className="h-5 w-5" />
                                            </Button>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700">SKU / Kode</label>
                                            <Input name="sku" defaultValue={editingItem?.sku} placeholder="SBN-001" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700">Kategori</label>
                                            <Input name="category" defaultValue={editingItem?.category} placeholder="Kebutuhan Mandi" />
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Stok Awal</label>
                                    <Input name="stock" type="number" defaultValue={editingItem?.stock || 0} required />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Harga Beli</label>
                                        <Input name="purchase_price" type="number" defaultValue={editingItem?.purchase_price || 0} required />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Harga Jual</label>
                                        <Input name="selling_price" type="number" defaultValue={editingItem?.selling_price || 0} required />
                                    </div>
                                </div>
                                <Button type="submit" className="w-full h-12 mt-4">
                                    {editingItem ? 'Simpan Perubahan' : 'Tambah Ke Inventori'}
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
            {isScannerOpen && (
                <BarcodeScanner
                    onScan={(text) => {
                        setScannedBarcode(text);
                        setIsScannerOpen(false);
                    }}
                    onClose={() => setIsScannerOpen(false)}
                />
            )}
        </div>
    );
}
