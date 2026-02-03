"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/core";
import { Mail, ArrowLeft, Send, Store } from "lucide-react";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleReset = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSuccess(true);
        }, 1500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
            <div className="w-full max-w-md space-y-8 animate-in fade-in zoom-in duration-500">
                <div className="text-center">
                    <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-indigo-600 text-white shadow-xl shadow-indigo-200 mb-6">
                        <Store className="h-8 w-8" />
                    </div>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Lupa Password?</h1>
                    <p className="text-slate-500 mt-2">Jangan khawatir, kami akan membantu Anda.</p>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
                    {success ? (
                        <div className="text-center py-4">
                            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100 text-emerald-600 mb-6">
                                <Send className="h-8 w-8" />
                            </div>
                            <h2 className="text-xl font-bold text-slate-900">Email Terkirim!</h2>
                            <p className="text-slate-500 mt-2 mb-8">
                                Instruksi reset password telah dikirim ke <strong>{email}</strong>.
                            </p>
                            <Link href="/login">
                                <Button className="w-full bg-indigo-600">Kembali ke Login</Button>
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleReset} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 px-1">Alamat Email</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                                        placeholder="nama@warung.com"
                                    />
                                </div>
                            </div>

                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full h-14 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl shadow-xl shadow-indigo-600/20 transition-all active:scale-95 flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <>
                                        Kirim Instruksi <Send className="h-5 w-5" />
                                    </>
                                )}
                            </Button>

                            <Link href="/login" className="flex items-center justify-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors py-2">
                                <ArrowLeft className="h-4 w-4" /> Kembali ke Login
                            </Link>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
