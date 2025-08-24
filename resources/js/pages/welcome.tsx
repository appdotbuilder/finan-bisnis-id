import React from 'react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

interface User {
    id: number;
    name: string;
    email: string;
}

interface Props {
    auth?: {
        user: User;
    };
    [key: string]: unknown;
}

export default function Welcome({ auth }: Props) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-6">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">💰</span>
                            </div>
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-slate-700 bg-clip-text text-transparent">
                                KeuanganKu
                            </h1>
                        </div>
                        <div className="flex items-center space-x-4">
                            {auth?.user ? (
                                <Link href="/dashboard">
                                    <Button className="bg-blue-600 hover:bg-blue-700">
                                        Dashboard
                                    </Button>
                                </Link>
                            ) : (
                                <>
                                    <Link href="/login">
                                        <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                                            Masuk
                                        </Button>
                                    </Link>
                                    <Link href="/register">
                                        <Button className="bg-blue-600 hover:bg-blue-700">
                                            Daftar
                                        </Button>
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="py-16 text-center">
                    <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
                        💼 Sistem Manajemen
                        <br />
                        <span className="bg-gradient-to-r from-blue-600 to-slate-600 bg-clip-text text-transparent">
                            Keuangan Bisnis
                        </span>
                    </h2>
                    <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
                        Solusi lengkap untuk mengelola keuangan bisnis kecil dan lembaga Anda dengan mudah, aman, dan profesional.
                    </p>
                    
                    {!auth?.user && (
                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                            <Link href="/register">
                                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8 py-4 text-lg">
                                    🚀 Mulai Gratis
                                </Button>
                            </Link>
                            <Link href="/login">
                                <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg">
                                    📊 Lihat Demo
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 py-16">
                    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                            <span className="text-2xl">📈</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-3 text-slate-900">Kategori Transaksi</h3>
                        <p className="text-slate-600">Pemasukan, pengeluaran, dan pengembalian dengan perhitungan saldo otomatis</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                            <span className="text-2xl">📊</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-3 text-slate-900">Laporan Lengkap</h3>
                        <p className="text-slate-600">Export PDF & Excel dengan periode harian, mingguan, bulanan, dan tahunan</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                            <span className="text-2xl">🏢</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-3 text-slate-900">Profil Organisasi</h3>
                        <p className="text-slate-600">Kelola informasi lengkap perusahaan termasuk logo dan kontak</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
                        <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                            <span className="text-2xl">👥</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-3 text-slate-900">Manajemen Pengguna</h3>
                        <p className="text-slate-600">Sistem role Super Admin, Admin, dan Staff dengan hak akses berbeda</p>
                    </div>
                </div>

                {/* Dashboard Preview */}
                <div className="py-16">
                    <div className="text-center mb-12">
                        <h3 className="text-3xl font-bold text-slate-900 mb-4">📱 Interface Modern & Responsif</h3>
                        <p className="text-xl text-slate-600">Dashboard yang bersih dan mudah digunakan</p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-2xl p-8 border border-slate-200">
                        <div className="grid md:grid-cols-3 gap-6 mb-8">
                            <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl text-white">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-green-100">Total Pemasukan</p>
                                        <p className="text-2xl font-bold">Rp 15.500.000</p>
                                    </div>
                                    <span className="text-3xl">💰</span>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-red-500 to-red-600 p-6 rounded-xl text-white">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-red-100">Total Pengeluaran</p>
                                        <p className="text-2xl font-bold">Rp 8.750.000</p>
                                    </div>
                                    <span className="text-3xl">💸</span>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl text-white">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-blue-100">Saldo Akhir</p>
                                        <p className="text-2xl font-bold">Rp 6.750.000</p>
                                    </div>
                                    <span className="text-3xl">🏦</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-50 rounded-xl p-6">
                            <h4 className="font-semibold text-slate-900 mb-4">📋 Transaksi Terbaru</h4>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center py-2 border-b border-slate-200 last:border-0">
                                    <div>
                                        <p className="font-medium text-slate-900">Penjualan Produk A</p>
                                        <p className="text-sm text-slate-500">19 Des 2024</p>
                                    </div>
                                    <span className="text-green-600 font-semibold">+Rp 2.500.000</span>
                                </div>
                                <div className="flex justify-between items-center py-2 border-b border-slate-200 last:border-0">
                                    <div>
                                        <p className="font-medium text-slate-900">Pembelian Bahan Baku</p>
                                        <p className="text-sm text-slate-500">18 Des 2024</p>
                                    </div>
                                    <span className="text-red-600 font-semibold">-Rp 1.200.000</span>
                                </div>
                                <div className="flex justify-between items-center py-2">
                                    <div>
                                        <p className="font-medium text-slate-900">Pembayaran Listrik</p>
                                        <p className="text-sm text-slate-500">17 Des 2024</p>
                                    </div>
                                    <span className="text-red-600 font-semibold">-Rp 450.000</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                {!auth?.user && (
                    <div className="bg-gradient-to-r from-blue-600 to-slate-700 rounded-2xl p-12 text-center text-white my-16">
                        <h3 className="text-3xl font-bold mb-4">🎯 Siap Mengelola Keuangan Anda?</h3>
                        <p className="text-xl mb-8 text-blue-100">
                            Bergabung dengan ribuan bisnis yang telah mempercayai sistem kami
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/register">
                                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-semibold">
                                    ✨ Mulai Sekarang
                                </Button>
                            </Link>
                            <Link href="/login">
                                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg">
                                    👤 Sudah Punya Akun
                                </Button>
                            </Link>
                        </div>
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="bg-slate-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="flex items-center justify-center space-x-3 mb-4">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold">💰</span>
                        </div>
                        <h1 className="text-xl font-bold">KeuanganKu</h1>
                    </div>
                    <p className="text-slate-400">
                        © 2024 KeuanganKu. Solusi manajemen keuangan terpercaya untuk bisnis Anda.
                    </p>
                </div>
            </footer>
        </div>
    );
}