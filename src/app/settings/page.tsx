"use client";

import { Card } from "@/components/Card";
import { Button, Input } from "@/components/ui/core";
import { User, Bell, Shield, Database, Save, Moon, Sun, Lock, CreditCard, UserCircle } from "lucide-react";
import { useState, useEffect } from "react";

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState('profile');
    const [user, setUser] = useState<any>(null);
    const [saveLoading, setSaveLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        fetch('/api/auth/me')
            .then(res => res.json())
            .then(data => {
                if (data.user) setUser(data.user);
            });
    }, []);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaveLoading(true);
        setMessage({ type: '', text: '' });

        const formData = new FormData(e.currentTarget as HTMLFormElement);
        const name = formData.get('userName');

        try {
            const res = await fetch('/api/auth/update', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name }),
            });

            const result = await res.json();
            if (res.ok) {
                setUser(result.user);
                setMessage({ type: 'success', text: result.message });
                // Reset message after 3 seconds
                setTimeout(() => setMessage({ type: '', text: '' }), 3000);
            } else {
                setMessage({ type: 'error', text: result.error });
            }
        } catch (err) {
            setMessage({ type: 'error', text: 'Kesalahan jaringan' });
        } finally {
            setSaveLoading(false);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <header>
                <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-1">Pengaturan</h2>
                <p className="text-slate-600">Konfigurasi akun dan sistem warung Anda.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <aside className="lg:col-span-1 space-y-2">
                    {message.text && (
                        <div className={`p-4 mb-4 rounded-xl border text-sm font-medium animate-in fade-in slide-in-from-top-2 duration-300 ${message.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 'bg-rose-50 border-rose-100 text-rose-600'
                            }`}>
                            {message.text}
                        </div>
                    )}
                    <button
                        onClick={() => setActiveTab('profile')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'profile' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'}`}
                    >
                        <User className="h-4 w-4" /> Profil Warung
                    </button>
                    <button
                        onClick={() => setActiveTab('account')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'account' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'}`}
                    >
                        <UserCircle className="h-4 w-4" /> Manajemen Akun
                    </button>
                    <button
                        onClick={() => setActiveTab('notifications')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'notifications' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'}`}
                    >
                        <Bell className="h-4 w-4" /> Notifikasi
                    </button>
                    <button
                        onClick={() => setActiveTab('security')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'security' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'}`}
                    >
                        <Shield className="h-4 w-4" /> Keamanan
                    </button>
                    <button
                        onClick={() => setActiveTab('database')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'database' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'}`}
                    >
                        <Database className="h-4 w-4" /> Database (MySQL)
                    </button>
                </aside>

                <form onSubmit={handleSave} className="lg:col-span-3 space-y-6">
                    {activeTab === 'profile' && (
                        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
                            <Card title="Informasi Warung" icon={<User className="h-5 w-5" />}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-500">Nama Warung</label>
                                        <Input name="warungName" defaultValue="Warung Serba Ada" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-500">Pemilik</label>
                                        <Input name="ownerName" defaultValue="Administrator" />
                                    </div>
                                    <div className="col-span-2 space-y-2">
                                        <label className="text-sm font-medium text-slate-500">Alamat</label>
                                        <Input name="address" defaultValue="Jl. Raya Utama No. 123" />
                                    </div>
                                </div>
                            </Card>
                            <Card title="Preferensi Tampilan" icon={<Sun className="h-5 w-5" />}>
                                <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 rounded-lg bg-white text-indigo-600 shadow-sm">
                                            <Sun className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900">Mode Terang (Refresh Cerah)</p>
                                            <p className="text-xs text-slate-500">Tema aktif saat ini.</p>
                                        </div>
                                    </div>
                                    <Button type="button" variant="outline" className="text-xs h-8">Ubah Tema</Button>
                                </div>
                            </Card>
                        </div>
                    )}
                    {activeTab === 'account' && (
                        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
                            <Card title="Detail Akun Pengguna" icon={<UserCircle className="h-5 w-5" />}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-500">Nama Lengkap</label>
                                        <Input name="userName" key={user?.name} defaultValue={user?.name || ""} placeholder="Memuat..." />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-500">Alamat Email</label>
                                        <Input defaultValue={user?.email || ""} placeholder="Memuat..." disabled />
                                    </div>
                                    <div className="col-span-2 p-4 rounded-xl bg-slate-50 border border-slate-100 italic text-xs text-slate-500">
                                        Email Anda digunakan untuk login dan tidak dapat diubah oleh administrator demi alasan keamanan.
                                    </div>
                                </div>
                            </Card>
                        </div>
                    )}

                    {activeTab === 'notifications' && (
                        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
                            <Card title="Pengaturan Notifikasi" icon={<Bell className="h-5 w-5" />}>
                                <div className="space-y-4">
                                    {[
                                        { title: "Notifikasi Stok Rendah", desc: "Beritahu saya jika barang hampir habis." },
                                        { title: "Laporan Harian", desc: "Kirim ringkasan transaksi setiap malam." },
                                        { title: "Update Sistem", desc: "Informasi mengenai fitur baru aplikasi." }
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                                            <div>
                                                <p className="text-sm font-bold text-slate-900">{item.title}</p>
                                                <p className="text-xs text-slate-500">{item.desc}</p>
                                            </div>
                                            <div className="w-12 h-6 bg-indigo-600 rounded-full relative p-1 cursor-pointer">
                                                <div className="absolute right-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        </div>
                    )}

                    {activeTab === 'security' && (
                        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
                            <Card title="Keamanan Akun" icon={<Lock className="h-5 w-5" />}>
                                <div className="space-y-4 max-w-md">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-500">Password Saat Ini</label>
                                        <Input type="password" placeholder="••••••••" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-500">Password Baru</label>
                                        <Input type="password" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-500">Konfirmasi Password</label>
                                        <Input type="password" />
                                    </div>
                                </div>
                            </Card>
                        </div>
                    )}

                    {activeTab === 'database' && (
                        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
                            <Card title="Koneksi Database" icon={<Database className="h-5 w-5" />}>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-500">Host</label>
                                        <Input name="dbHost" defaultValue="127.0.0.1" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-500">Port</label>
                                        <Input name="dbPort" defaultValue="3306" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-500">Database</label>
                                        <Input name="dbName" defaultValue="warung" />
                                    </div>
                                </div>
                                <div className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                                    <p className="text-sm text-emerald-600 font-medium">Terhubung ke MySQL XAMPP</p>
                                </div>

                                <div className="mt-8 pt-8 border-t border-slate-100">
                                    <h4 className="text-sm font-bold text-slate-900 mb-2">Simulasi & Testing</h4>
                                    <p className="text-xs text-slate-500 mb-4">Gunakan ini untuk mengisi data contoh (Beras, Minyak, dll) ke dalam database untuk melihat tampilan aplikasi dengan data lengkap.</p>
                                    <Button
                                        type="button"
                                        onClick={async () => {
                                            if (confirm('Simulasi akan menghapus data yang ada sekarang. Lanjutkan?')) {
                                                const res = await fetch('/api/seed', { method: 'POST' });
                                                const data = await res.json();
                                                alert(data.message || data.error);
                                                window.location.reload();
                                            }
                                        }}
                                        variant="outline"
                                        className="w-full border-indigo-200 text-indigo-600 hover:bg-indigo-50"
                                    >
                                        Mulai Simulasi Data
                                    </Button>
                                </div>
                            </Card>
                        </div>
                    )}

                    <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                        <Button type="button" variant="outline">Batalkan</Button>
                        <Button type="submit" disabled={saveLoading} className="flex items-center gap-2">
                            {saveLoading ? <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save className="h-4 w-4" />}
                            Simpan Perubahan
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
