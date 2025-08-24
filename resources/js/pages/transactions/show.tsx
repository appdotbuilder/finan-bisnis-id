import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { type BreadcrumbItem } from '@/types';

interface User {
    id: number;
    name: string;
}

interface Category {
    id: number;
    name: string;
    type: string;
}

interface Transaction {
    id: number;
    description: string;
    amount: string;
    transaction_date: string;
    notes?: string;
    receipt_file?: string;
    category: Category;
    user: User;
    created_at: string;
    updated_at: string;
}

interface Props {
    transaction: Transaction;
    [key: string]: unknown;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Transaksi',
        href: '/transactions',
    },
    {
        title: 'Detail Transaksi',
        href: '#',
    },
];

export default function ShowTransaction({ transaction }: Props) {
    const formatCurrency = (amount: string) => {
        const num = parseFloat(amount);
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(num);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });
    };

    const formatDateTime = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const handleDelete = () => {
        if (confirm('Apakah Anda yakin ingin menghapus transaksi ini?')) {
            router.delete(`/transactions/${transaction.id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Detail Transaksi - ${transaction.description}`} />
            
            <div className="max-w-4xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">👁️ Detail Transaksi</h1>
                        <p className="text-gray-600 mt-1">Informasi lengkap transaksi</p>
                    </div>
                    <div className="mt-4 sm:mt-0 flex space-x-3">
                        <Link href={`/transactions/${transaction.id}/edit`}>
                            <Button className="bg-blue-600 hover:bg-blue-700">
                                ✏️ Edit Transaksi
                            </Button>
                        </Link>
                        <Button 
                            variant="destructive" 
                            onClick={handleDelete}
                        >
                            🗑️ Hapus
                        </Button>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Main Transaction Details */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Transaction Info Card */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">📋 Informasi Transaksi</h3>
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1">Deskripsi</label>
                                    <p className="text-gray-900 font-medium">{transaction.description}</p>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-600 mb-1">Kategori</label>
                                        <div className="flex items-center space-x-2">
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                                transaction.category.type === 'pemasukan' 
                                                    ? 'bg-green-100 text-green-800'
                                                    : transaction.category.type === 'pengeluaran'
                                                    ? 'bg-red-100 text-red-800'
                                                    : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                                {transaction.category.type === 'pemasukan' ? '💰' : 
                                                 transaction.category.type === 'pengeluaran' ? '💸' : '🔄'}
                                            </span>
                                            <span className="text-gray-900">{transaction.category.name}</span>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-600 mb-1">Jenis Transaksi</label>
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                                            transaction.category.type === 'pemasukan' 
                                                ? 'bg-green-100 text-green-800'
                                                : transaction.category.type === 'pengeluaran'
                                                ? 'bg-red-100 text-red-800'
                                                : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                            {transaction.category.type === 'pemasukan' ? 'Pemasukan' :
                                             transaction.category.type === 'pengeluaran' ? 'Pengeluaran' : 'Pengembalian'}
                                        </span>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1">Jumlah</label>
                                    <p className={`text-2xl font-bold ${
                                        transaction.category.type === 'pemasukan' 
                                            ? 'text-green-600'
                                            : transaction.category.type === 'pengeluaran'
                                            ? 'text-red-600'
                                            : 'text-yellow-600'
                                    }`}>
                                        {transaction.category.type === 'pemasukan' ? '+' : 
                                         transaction.category.type === 'pengeluaran' ? '-' : ''}
                                        {formatCurrency(transaction.amount)}
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1">Tanggal Transaksi</label>
                                    <p className="text-gray-900 font-medium">{formatDate(transaction.transaction_date)}</p>
                                </div>

                                {transaction.notes && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-600 mb-1">Catatan</label>
                                        <div className="bg-gray-50 rounded-lg p-3">
                                            <p className="text-gray-900">{transaction.notes}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Receipt File */}
                        {transaction.receipt_file && (
                            <div className="bg-white rounded-lg shadow p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">📎 Bukti Transaksi</h3>
                                <div className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg">
                                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                        <span className="text-blue-600 text-lg">📄</span>
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-900">File Bukti</p>
                                        <p className="text-sm text-gray-500">{transaction.receipt_file.split('/').pop()}</p>
                                    </div>
                                    <a
                                        href={`/storage/${transaction.receipt_file}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:text-blue-800 font-medium"
                                    >
                                        👁️ Lihat File
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-4">
                        {/* Transaction Meta */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <h3 className="font-semibold text-gray-900 mb-4">ℹ️ Informasi Tambahan</h3>
                            
                            <div className="space-y-3">
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1">ID Transaksi</label>
                                    <p className="text-gray-900 font-mono text-sm">#{transaction.id}</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1">Dibuat Oleh</label>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                            <span className="text-blue-600 text-sm font-medium">
                                                {transaction.user.name.charAt(0).toUpperCase()}
                                            </span>
                                        </div>
                                        <span className="text-gray-900">{transaction.user.name}</span>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1">Dibuat Pada</label>
                                    <p className="text-gray-900 text-sm">{formatDateTime(transaction.created_at)}</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1">Terakhir Diperbarui</label>
                                    <p className="text-gray-900 text-sm">{formatDateTime(transaction.updated_at)}</p>
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <h3 className="font-semibold text-gray-900 mb-4">⚡ Aksi</h3>
                            
                            <div className="space-y-2">
                                <Link href={`/transactions/${transaction.id}/edit`} className="block">
                                    <Button variant="outline" className="w-full justify-start">
                                        ✏️ Edit Transaksi
                                    </Button>
                                </Link>
                                
                                <Button 
                                    variant="outline" 
                                    className="w-full justify-start"
                                    onClick={() => window.print()}
                                >
                                    🖨️ Cetak Detail
                                </Button>
                                
                                <Link href="/transactions" className="block">
                                    <Button variant="outline" className="w-full justify-start">
                                        ← Kembali ke Daftar
                                    </Button>
                                </Link>
                                
                                <Button 
                                    variant="destructive" 
                                    className="w-full justify-start"
                                    onClick={handleDelete}
                                >
                                    🗑️ Hapus Transaksi
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}