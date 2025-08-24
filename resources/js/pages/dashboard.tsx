import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { type BreadcrumbItem } from '@/types';

interface Transaction {
    id: number;
    description: string;
    amount: string;
    transaction_date: string;
    category: {
        name: string;
        type: string;
    };
    user: {
        name: string;
    };
}

interface Summary {
    pemasukan_total: number;
    pengeluaran_total: number;
    pengembalian_total: number;
    saldo_akhir: number;
}

interface ChartDataItem {
    month: string;
    pemasukan: number;
    pengeluaran: number;
}

interface Props {
    summary: Summary;
    recent_transactions: Transaction[];
    chart_data: ChartDataItem[];
    [key: string]: unknown;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function Dashboard({ summary, recent_transactions, chart_data }: Props) {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard - KeuanganKu" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">💼 Dashboard Keuangan</h1>
                        <p className="text-gray-600 mt-1">Ringkasan keuangan bulan ini</p>
                    </div>
                    <div className="mt-4 sm:mt-0">
                        <Link href="/transactions/create">
                            <Button className="bg-blue-600 hover:bg-blue-700">
                                ➕ Tambah Transaksi
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
                        <div className="flex items-center">
                            <div className="flex-1">
                                <h3 className="text-sm font-medium text-gray-500">💰 Total Pemasukan</h3>
                                <p className="text-2xl font-bold text-green-600">
                                    {formatCurrency(summary.pemasukan_total)}
                                </p>
                            </div>
                            <div className="ml-4">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                    <span className="text-xl">📈</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-red-500">
                        <div className="flex items-center">
                            <div className="flex-1">
                                <h3 className="text-sm font-medium text-gray-500">💸 Total Pengeluaran</h3>
                                <p className="text-2xl font-bold text-red-600">
                                    {formatCurrency(summary.pengeluaran_total)}
                                </p>
                            </div>
                            <div className="ml-4">
                                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                                    <span className="text-xl">📉</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
                        <div className="flex items-center">
                            <div className="flex-1">
                                <h3 className="text-sm font-medium text-gray-500">🔄 Total Pengembalian</h3>
                                <p className="text-2xl font-bold text-yellow-600">
                                    {formatCurrency(summary.pengembalian_total)}
                                </p>
                            </div>
                            <div className="ml-4">
                                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                                    <span className="text-xl">↩️</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={`bg-white rounded-lg shadow p-6 border-l-4 ${summary.saldo_akhir >= 0 ? 'border-blue-500' : 'border-red-500'}`}>
                        <div className="flex items-center">
                            <div className="flex-1">
                                <h3 className="text-sm font-medium text-gray-500">🏦 Saldo Akhir</h3>
                                <p className={`text-2xl font-bold ${summary.saldo_akhir >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
                                    {formatCurrency(summary.saldo_akhir)}
                                </p>
                            </div>
                            <div className="ml-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${summary.saldo_akhir >= 0 ? 'bg-blue-100' : 'bg-red-100'}`}>
                                    <span className="text-xl">{summary.saldo_akhir >= 0 ? '💎' : '⚠️'}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Charts and Recent Transactions */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Chart */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">📊 Grafik 6 Bulan Terakhir</h3>
                        <div className="h-64 flex items-end justify-between space-x-2">
                            {chart_data.map((item, index) => {
                                const maxValue = Math.max(...chart_data.map(d => Math.max(d.pemasukan, d.pengeluaran)));
                                const pemasukanHeight = maxValue > 0 ? (item.pemasukan / maxValue) * 200 : 0;
                                const pengeluaranHeight = maxValue > 0 ? (item.pengeluaran / maxValue) * 200 : 0;
                                
                                return (
                                    <div key={index} className="flex-1 flex flex-col items-center">
                                        <div className="flex items-end space-x-1 mb-2 h-52">
                                            <div 
                                                className="bg-green-500 rounded-t min-w-4"
                                                style={{ height: `${pemasukanHeight}px` }}
                                                title={`Pemasukan: ${formatCurrency(item.pemasukan)}`}
                                            />
                                            <div 
                                                className="bg-red-500 rounded-t min-w-4"
                                                style={{ height: `${pengeluaranHeight}px` }}
                                                title={`Pengeluaran: ${formatCurrency(item.pengeluaran)}`}
                                            />
                                        </div>
                                        <div className="text-xs text-gray-600 text-center">
                                            {item.month}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="flex justify-center mt-4 space-x-4">
                            <div className="flex items-center space-x-2">
                                <div className="w-3 h-3 bg-green-500 rounded"></div>
                                <span className="text-sm text-gray-600">Pemasukan</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <div className="w-3 h-3 bg-red-500 rounded"></div>
                                <span className="text-sm text-gray-600">Pengeluaran</span>
                            </div>
                        </div>
                    </div>

                    {/* Recent Transactions */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">📝 Transaksi Terbaru</h3>
                            <Link href="/transactions">
                                <Button variant="outline" size="sm">
                                    Lihat Semua
                                </Button>
                            </Link>
                        </div>
                        <div className="space-y-3 max-h-64 overflow-y-auto">
                            {recent_transactions.length > 0 ? (
                                recent_transactions.map((transaction) => (
                                    <div key={transaction.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                                        <div className="flex-1">
                                            <h4 className="font-medium text-gray-900 text-sm">
                                                {transaction.description}
                                            </h4>
                                            <div className="flex items-center space-x-2 mt-1">
                                                <span className={`text-xs px-2 py-1 rounded-full ${
                                                    transaction.category.type === 'pemasukan' 
                                                        ? 'bg-green-100 text-green-800'
                                                        : transaction.category.type === 'pengeluaran'
                                                        ? 'bg-red-100 text-red-800'
                                                        : 'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                    {transaction.category.name}
                                                </span>
                                                <span className="text-xs text-gray-500">
                                                    {formatDate(transaction.transaction_date)}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className={`font-semibold ${
                                                transaction.category.type === 'pemasukan' 
                                                    ? 'text-green-600'
                                                    : transaction.category.type === 'pengeluaran'
                                                    ? 'text-red-600'
                                                    : 'text-yellow-600'
                                            }`}>
                                                {transaction.category.type === 'pemasukan' ? '+' : 
                                                 transaction.category.type === 'pengeluaran' ? '-' : ''}
                                                {formatCurrency(parseFloat(transaction.amount))}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-8 text-gray-500">
                                    <span className="text-4xl mb-2 block">📭</span>
                                    <p>Belum ada transaksi</p>
                                    <Link href="/transactions/create">
                                        <Button className="mt-2" size="sm">
                                            Tambah Transaksi Pertama
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">⚡ Aksi Cepat</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <Link href="/transactions/create">
                            <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                                <div className="text-center">
                                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                                        <span className="text-xl">➕</span>
                                    </div>
                                    <p className="text-sm font-medium text-gray-900">Tambah Transaksi</p>
                                </div>
                            </div>
                        </Link>

                        <Link href="/transactions">
                            <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                                <div className="text-center">
                                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                                        <span className="text-xl">📊</span>
                                    </div>
                                    <p className="text-sm font-medium text-gray-900">Lihat Transaksi</p>
                                </div>
                            </div>
                        </Link>

                        <Link href="/reports">
                            <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                                <div className="text-center">
                                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                                        <span className="text-xl">📈</span>
                                    </div>
                                    <p className="text-sm font-medium text-gray-900">Laporan</p>
                                </div>
                            </div>
                        </Link>

                        <Link href="/organization">
                            <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                                <div className="text-center">
                                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                                        <span className="text-xl">🏢</span>
                                    </div>
                                    <p className="text-sm font-medium text-gray-900">Profil Organisasi</p>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}