import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Laporan',
        href: '/reports',
    },
];

export default function ReportsIndex() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Laporan - KeuanganKu" />
            
            <div className="space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">📈 Laporan Keuangan</h1>
                    <p className="text-gray-600 mt-1">Buat dan unduh laporan dalam format PDF dan Excel</p>
                </div>

                {/* Report Types */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Daily Report */}
                    <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">📅</span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Laporan Harian</h3>
                                <p className="text-sm text-gray-600">Transaksi per hari</p>
                            </div>
                        </div>
                        <p className="text-gray-600 text-sm mb-4">
                            Laporan detail transaksi dalam periode satu hari tertentu
                        </p>
                        <div className="space-y-2">
                            <Button className="w-full bg-red-600 hover:bg-red-700">
                                📄 Unduh PDF
                            </Button>
                            <Button variant="outline" className="w-full">
                                📊 Unduh Excel
                            </Button>
                        </div>
                    </div>

                    {/* Weekly Report */}
                    <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">📊</span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Laporan Mingguan</h3>
                                <p className="text-sm text-gray-600">Ringkasan per minggu</p>
                            </div>
                        </div>
                        <p className="text-gray-600 text-sm mb-4">
                            Ringkasan transaksi dan analisis dalam periode mingguan
                        </p>
                        <div className="space-y-2">
                            <Button className="w-full bg-red-600 hover:bg-red-700">
                                📄 Unduh PDF
                            </Button>
                            <Button variant="outline" className="w-full">
                                📊 Unduh Excel
                            </Button>
                        </div>
                    </div>

                    {/* Monthly Report */}
                    <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">📈</span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Laporan Bulanan</h3>
                                <p className="text-sm text-gray-600">Analisis per bulan</p>
                            </div>
                        </div>
                        <p className="text-gray-600 text-sm mb-4">
                            Laporan komprehensif dengan analisis tren bulanan
                        </p>
                        <div className="space-y-2">
                            <Button className="w-full bg-red-600 hover:bg-red-700">
                                📄 Unduh PDF
                            </Button>
                            <Button variant="outline" className="w-full">
                                📊 Unduh Excel
                            </Button>
                        </div>
                    </div>

                    {/* Yearly Report */}
                    <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">📊</span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Laporan Tahunan</h3>
                                <p className="text-sm text-gray-600">Ringkasan per tahun</p>
                            </div>
                        </div>
                        <p className="text-gray-600 text-sm mb-4">
                            Laporan tahunan lengkap dengan proyeksi dan analisis
                        </p>
                        <div className="space-y-2">
                            <Button className="w-full bg-red-600 hover:bg-red-700">
                                📄 Unduh PDF
                            </Button>
                            <Button variant="outline" className="w-full">
                                📊 Unduh Excel
                            </Button>
                        </div>
                    </div>

                    {/* Custom Period */}
                    <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">🎯</span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Periode Custom</h3>
                                <p className="text-sm text-gray-600">Pilih rentang tanggal</p>
                            </div>
                        </div>
                        <p className="text-gray-600 text-sm mb-4">
                            Laporan dengan rentang tanggal sesuai kebutuhan Anda
                        </p>
                        <div className="space-y-2">
                            <Button className="w-full bg-red-600 hover:bg-red-700">
                                📄 Unduh PDF
                            </Button>
                            <Button variant="outline" className="w-full">
                                📊 Unduh Excel
                            </Button>
                        </div>
                    </div>

                    {/* Summary Report */}
                    <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">📋</span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Ringkasan Umum</h3>
                                <p className="text-sm text-gray-600">Overview keuangan</p>
                            </div>
                        </div>
                        <p className="text-gray-600 text-sm mb-4">
                            Ringkasan umum kondisi keuangan dan tren bisnis
                        </p>
                        <div className="space-y-2">
                            <Button className="w-full bg-red-600 hover:bg-red-700">
                                📄 Unduh PDF
                            </Button>
                            <Button variant="outline" className="w-full">
                                📊 Unduh Excel
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Quick Filter */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">🔍 Filter Laporan</h3>
                    <div className="grid md:grid-cols-4 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Tanggal Mulai
                            </label>
                            <input
                                type="date"
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Tanggal Akhir
                            </label>
                            <input
                                type="date"
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Jenis Transaksi
                            </label>
                            <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option value="">Semua Jenis</option>
                                <option value="pemasukan">Pemasukan</option>
                                <option value="pengeluaran">Pengeluaran</option>
                                <option value="pengembalian">Pengembalian</option>
                            </select>
                        </div>
                        
                        <div className="flex items-end">
                            <Button className="w-full bg-blue-600 hover:bg-blue-700">
                                🔍 Terapkan Filter
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Information */}
                <div className="bg-blue-50 rounded-lg p-6">
                    <h3 className="font-semibold text-blue-900 mb-3">ℹ️ Informasi Laporan</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <h4 className="font-medium text-blue-900 mb-2">Format PDF</h4>
                            <ul className="text-sm text-blue-800 space-y-1">
                                <li>• Laporan siap cetak dengan header organisasi</li>
                                <li>• Grafik dan tabel yang mudah dibaca</li>
                                <li>• Cocok untuk presentasi dan arsip</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-medium text-blue-900 mb-2">Format Excel</h4>
                            <ul className="text-sm text-blue-800 space-y-1">
                                <li>• Data mentah untuk analisis lanjutan</li>
                                <li>• Dapat diedit dan dimodifikasi</li>
                                <li>• Cocok untuk perhitungan tambahan</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}