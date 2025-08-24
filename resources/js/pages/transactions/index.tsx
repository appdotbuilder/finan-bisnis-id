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
}

interface PaginationLink {
    url?: string;
    label: string;
    active: boolean;
}

interface Pagination {
    data: Transaction[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
}

interface Props {
    transactions: Pagination;
    categories: Category[];
    filters: {
        start_date?: string;
        end_date?: string;
        type?: string;
        category_id?: string;
    };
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
];

export default function TransactionsIndex({ transactions, categories, filters }: Props) {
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
            month: 'short',
            year: 'numeric',
        });
    };

    const handleFilter = (filterData: Record<string, string>) => {
        const params = new URLSearchParams();
        Object.entries(filterData).forEach(([key, value]) => {
            if (value) {
                params.set(key, value);
            }
        });
        
        router.visit(`/transactions?${params.toString()}`, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const resetFilters = () => {
        router.visit('/transactions', {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Transaksi - KeuanganKu" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">📊 Daftar Transaksi</h1>
                        <p className="text-gray-600 mt-1">Kelola semua transaksi keuangan</p>
                    </div>
                    <div className="mt-4 sm:mt-0">
                        <Link href="/transactions/create">
                            <Button className="bg-blue-600 hover:bg-blue-700">
                                ➕ Tambah Transaksi
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">🔍 Filter Transaksi</h3>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Tanggal Mulai
                            </label>
                            <input
                                type="date"
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={filters.start_date || ''}
                                onChange={(e) => handleFilter({ ...filters, start_date: e.target.value })}
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Tanggal Akhir
                            </label>
                            <input
                                type="date"
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={filters.end_date || ''}
                                onChange={(e) => handleFilter({ ...filters, end_date: e.target.value })}
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Jenis Transaksi
                            </label>
                            <select
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={filters.type || ''}
                                onChange={(e) => handleFilter({ ...filters, type: e.target.value })}
                            >
                                <option value="">Semua Jenis</option>
                                <option value="pemasukan">Pemasukan</option>
                                <option value="pengeluaran">Pengeluaran</option>
                                <option value="pengembalian">Pengembalian</option>
                            </select>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Kategori
                            </label>
                            <select
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={filters.category_id || ''}
                                onChange={(e) => handleFilter({ ...filters, category_id: e.target.value })}
                            >
                                <option value="">Semua Kategori</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id.toString()}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    
                    {(filters.start_date || filters.end_date || filters.type || filters.category_id) && (
                        <div className="mt-4">
                            <Button
                                variant="outline"
                                onClick={resetFilters}
                                className="text-gray-600 hover:text-gray-800"
                            >
                                🗑️ Reset Filter
                            </Button>
                        </div>
                    )}
                </div>

                {/* Transactions Table */}
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Tanggal
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Deskripsi
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Kategori
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Jenis
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Jumlah
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Dibuat Oleh
                                    </th>
                                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {transactions.data.length > 0 ? (
                                    transactions.data.map((transaction) => (
                                        <tr key={transaction.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {formatDate(transaction.transaction_date)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900">
                                                <div className="max-w-xs truncate">
                                                    {transaction.description}
                                                </div>
                                                {transaction.notes && (
                                                    <div className="text-xs text-gray-500 mt-1">
                                                        {transaction.notes.substring(0, 50)}...
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {transaction.category.name}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                                    transaction.category.type === 'pemasukan' 
                                                        ? 'bg-green-100 text-green-800'
                                                        : transaction.category.type === 'pengeluaran'
                                                        ? 'bg-red-100 text-red-800'
                                                        : 'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                    {transaction.category.type === 'pemasukan' ? '💰 Pemasukan' :
                                                     transaction.category.type === 'pengeluaran' ? '💸 Pengeluaran' : '🔄 Pengembalian'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-right">
                                                <span className={
                                                    transaction.category.type === 'pemasukan' 
                                                        ? 'text-green-600'
                                                        : transaction.category.type === 'pengeluaran'
                                                        ? 'text-red-600'
                                                        : 'text-yellow-600'
                                                }>
                                                    {transaction.category.type === 'pemasukan' ? '+' : 
                                                     transaction.category.type === 'pengeluaran' ? '-' : ''}
                                                    {formatCurrency(transaction.amount)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {transaction.user.name}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                <div className="flex justify-center space-x-2">
                                                    <Link href={`/transactions/${transaction.id}`}>
                                                        <Button variant="outline" size="sm">
                                                            👁️ Lihat
                                                        </Button>
                                                    </Link>
                                                    <Link href={`/transactions/${transaction.id}/edit`}>
                                                        <Button variant="outline" size="sm">
                                                            ✏️ Edit
                                                        </Button>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} className="px-6 py-12 text-center">
                                            <div className="text-gray-500">
                                                <span className="text-4xl block mb-2">📭</span>
                                                <p className="text-lg">Tidak ada transaksi ditemukan</p>
                                                <p className="text-sm mt-1">Tambah transaksi pertama Anda</p>
                                                <Link href="/transactions/create">
                                                    <Button className="mt-4">
                                                        ➕ Tambah Transaksi
                                                    </Button>
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {transactions.data.length > 0 && (
                        <div className="bg-white px-6 py-3 border-t border-gray-200">
                            <div className="flex items-center justify-between">
                                <div className="text-sm text-gray-700">
                                    Menampilkan {(transactions.current_page - 1) * transactions.per_page + 1} sampai{' '}
                                    {Math.min(transactions.current_page * transactions.per_page, transactions.total)} dari{' '}
                                    {transactions.total} transaksi
                                </div>
                                
                                <div className="flex space-x-1">
                                    {transactions.links.map((link, index) => (
                                        <button
                                            key={index}
                                            onClick={() => link.url && router.visit(link.url)}
                                            disabled={!link.url}
                                            className={`px-3 py-2 text-sm rounded-md ${
                                                link.active
                                                    ? 'bg-blue-500 text-white'
                                                    : link.url
                                                    ? 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                                                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                            }`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}