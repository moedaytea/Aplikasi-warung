"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { StatCard, Card } from "@/components/Card";
import {
  TrendingUp,
  TrendingDown,
  Package,
  Wallet,
  Activity,
  ArrowRight,
  X,
  Plus,
  Minus,
  Barcode,
  Download
} from "lucide-react";
import BarcodeScanner from "@/components/BarcodeScanner";

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inventory, setInventory] = useState<any[]>([]);

  // States for Transaction Form Auto-calculation
  const [txType, setTxType] = useState('income');
  const [selectedItemId, setSelectedItemId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [amount, setAmount] = useState<number | string>('');
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  useEffect(() => {
    if (selectedItemId) {
      const item = inventory.find(i => i.id.toString() === selectedItemId);
      if (item) {
        const price = txType === 'income' ? item.selling_price : item.purchase_price;
        setAmount(price * quantity);
      }
    }
  }, [selectedItemId, quantity, txType, inventory]);

  const fetchData = () => {
    setLoading(true);
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(json => {
        setData(json);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    fetchData();
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (data.user) setUser(data.user);
      });

    fetch('/api/inventory')
      .then(res => res.json())
      .then(json => {
        if (Array.isArray(json)) {
          setInventory(json);
        } else {
          setInventory([]);
          console.error("Format data inventori tidak valid:", json);
        }
      })
      .catch(err => {
        setInventory([]);
        console.error("Gagal mengambil data inventori:", err);
      });
  }, []);

  const stats = [
    {
      title: "Total Persediaan",
      value: data?.stats?.totalInventory || "0",
      subtext: `${data?.stats?.lowStockCount || 0} items stok rendah`,
      icon: <Package className="h-5 w-5" />,
    },
    {
      title: "Pemasukan (Bulan ini)",
      value: `Rp ${(data?.stats?.income || 0).toLocaleString()}`,
      subtext: "Bandingkan dgn bln lalu",
      icon: <TrendingUp className="h-5 w-5 text-emerald-400" />,
      trend: { value: "+8%", positive: true }
    },
    {
      title: "Pengeluaran (Bulan ini)",
      value: `Rp ${(data?.stats?.expense || 0).toLocaleString()}`,
      subtext: "Bandingkan dgn bln lalu",
      icon: <TrendingDown className="h-5 w-5 text-rose-400" />,
      trend: { value: "-3%", positive: false }
    },
    {
      title: "Total Keuntungan",
      value: `Rp ${(data?.stats?.profit || 0).toLocaleString()}`,
      subtext: "Estimasi margin",
      icon: <Wallet className="h-5 w-5 text-indigo-400" />,
    },
  ];

  if (loading) return (
    <div className="flex items-center justify-center h-[calc(100vh-100px)]">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
        <p className="text-slate-500 font-medium">Memuat data dashboard...</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-2">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="h-1 w-8 bg-indigo-600 rounded-full" />
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Ikhtisar Bisnis</span>
          </div>
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
            Halo, {user?.name || "Penjual"}! 👋
          </h2>
          <p className="text-slate-500 text-lg max-w-lg leading-relaxed">
            Berikut adalah ringkasan performa warung Anda untuk hari ini.
          </p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <Link
            href="/reports"
            className="flex-1 md:flex-none px-6 py-3 rounded-2xl bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all font-bold text-sm shadow-sm flex items-center justify-center gap-2"
          >
            <Download className="h-4 w-4" /> Unduh Laporan
          </Link>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex-1 md:flex-none px-6 py-3 rounded-2xl bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 hover:bg-indigo-500 transition-all font-bold text-sm flex items-center justify-center gap-2"
          >
            <Plus className="h-5 w-5" /> Transaksi Baru
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <StatCard key={i} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Aktivitas Terbaru" icon={<Activity className="h-5 w-5" />} className="lg:col-span-2">
          <div className="space-y-4">
            {!data?.recentActivities || data.recentActivities.length === 0 ? (
              <div className="py-12 text-center text-slate-400">Belum ada aktivitas transaksi.</div>
            ) : (
              data.recentActivities.map((activity: any, i: number) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-indigo-200 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center ${activity.type === 'income' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                      {activity.type === 'income' ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                        {activity.type === 'income' ? `Penjualan ${activity.item_name || 'Umum'}` : (activity.description || 'Pengeluaran')}
                      </p>
                      <p className="text-xs text-slate-500">
                        {new Date(activity.date).toLocaleTimeString('id-ID')} • Transaksi #{activity.id}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-bold ${activity.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {activity.type === 'income' ? '+' : '-'} Rp {activity.amount.toLocaleString()}
                    </p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Sukses</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        <Card title="Stok Menipis" icon={<Package className="h-5 w-5 text-rose-400" />}>
          <div className="space-y-4">
            {!data?.lowStockItems || data.lowStockItems.length === 0 ? (
              <div className="py-8 text-center text-slate-500 text-sm">Semua stok terpantau aman.</div>
            ) : (
              data.lowStockItems.map((item: any, i: number) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-300">{item.name}</span>
                    <span className="text-rose-400 font-bold">{item.stock} unit</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.3)]"
                      style={{ width: `${Math.min((item.stock / 10) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))
            )}
            <button className="w-full mt-4 py-2 text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors">
              LIHAT SEMUA INVENTORI →
            </button>
          </div>
        </Card>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 drop-shadow-2xl">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Transaksi Baru</h3>
                  <p className="text-slate-500 text-sm">Catat arus kas atau penjualan barang.</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="h-6 w-6 text-slate-400" />
                </button>
              </div>

              <form onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const payload = {
                  type: formData.get('type'),
                  item_id: formData.get('item_id') || null,
                  amount: Number(formData.get('amount')),
                  quantity: Number(formData.get('quantity')) || 1,
                  description: formData.get('description'),
                };

                const res = await fetch('/api/transactions', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(payload),
                });

                if (res.ok) {
                  setIsModalOpen(false);
                  fetchData();
                  // Reset form states
                  setTxType('income');
                  setSelectedItemId('');
                  setQuantity(1);
                  setAmount('');
                }
              }} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <label className="relative cursor-pointer">
                    <input type="radio" name="type" value="income" checked={txType === 'income'} onChange={(e) => setTxType(e.target.value)} className="peer sr-only" />
                    <div className="flex items-center justify-center gap-2 p-4 rounded-2xl border-2 border-slate-100 bg-slate-50 text-slate-600 peer-checked:border-emerald-500 peer-checked:bg-emerald-50 peer-checked:text-emerald-700 transition-all">
                      <Plus className="h-5 w-5" />
                      <span className="font-bold">Pemasukan</span>
                    </div>
                  </label>
                  <label className="relative cursor-pointer">
                    <input type="radio" name="type" value="expense" checked={txType === 'expense'} onChange={(e) => setTxType(e.target.value)} className="peer sr-only" />
                    <div className="flex items-center justify-center gap-2 p-4 rounded-2xl border-2 border-slate-100 bg-slate-50 text-slate-600 peer-checked:border-rose-500 peer-checked:bg-rose-50 peer-checked:text-rose-700 transition-all">
                      <Minus className="h-5 w-5" />
                      <span className="font-bold">Pengeluaran</span>
                    </div>
                  </label>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 px-1">Pilih Barang (Opsional)</label>
                  <div className="flex gap-2">
                    <select
                      name="item_id"
                      value={selectedItemId}
                      onChange={(e) => setSelectedItemId(e.target.value)}
                      className="flex-1 h-12 px-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 appearance-none"
                    >
                      <option value="">-- Bukan Penjualan Barang --</option>
                      {Array.isArray(inventory) && inventory.map(item => (
                        <option key={item.id} value={item.id}>{item.name} (Stok: {item.stock})</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setIsScannerOpen(true)}
                      className="h-12 px-4 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                    >
                      <Barcode className="h-5 w-5" />
                      <span className="hidden sm:inline">Scan</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 px-1">Jumlah Unit</label>
                    <input
                      name="quantity"
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      min="1"
                      className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 px-1">Total Nominal</label>
                    <input
                      name="amount"
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      required
                      placeholder="Rp 0"
                      className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 px-1">Catatan</label>
                  <textarea name="description" className="w-full p-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 h-24 resize-none" placeholder="Contoh: Penjualan harian, beli sabun, dll."></textarea>
                </div>

                <button type="submit" className="w-full h-14 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl shadow-xl shadow-indigo-600/20 transition-all active:scale-95 flex items-center justify-center gap-2">
                  Simpan Transaksi
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
      {isScannerOpen && (
        <BarcodeScanner
          onScan={(text) => {
            const item = inventory.find(i => i.barcode === text || i.sku === text);
            if (item) {
              setSelectedItemId(item.id.toString());
              setIsScannerOpen(false);
            } else {
              alert("Barang tidak ditemukan!");
              setIsScannerOpen(false);
            }
          }}
          onClose={() => setIsScannerOpen(false)}
        />
      )}
    </div>
  );
}
