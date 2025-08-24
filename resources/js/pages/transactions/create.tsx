import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { type BreadcrumbItem } from '@/types';

interface Category {
    id: number;
    name: string;
    type: string;
}

interface Props {
    categories: Category[];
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
        title: 'Tambah Transaksi',
        href: '/transactions/create',
    },
];

export default function CreateTransaction({ categories }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        category_id: '',
        description: '',
        amount: '',
        transaction_date: new Date().toISOString().split('T')[0],
        notes: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('transactions.store'));
    };

    const selectedCategory = categories.find(c => c.id.toString() === data.category_id);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Tambah Transaksi - KeuanganKu" />
            
            <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-gray-900">➕ Tambah Transaksi Baru</h1>
                        <p className="text-gray-600 mt-1">Masukkan detail transaksi keuangan</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Category Selection */}
                        <div>
                            <label htmlFor="category_id" className="block text-sm font-medium text-gray-700 mb-1">
                                Kategori Transaksi <span className="text-red-500">*</span>
                            </label>
                            <select
                                id="category_id"
                                value={data.category_id}
                                onChange={(e) => setData('category_id', e.target.value)}
                                className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.category_id ? 'border-red-300' : 'border-gray-300'
                                }`}
                                required
                            >
                                <option value="">Pilih Kategori</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id.toString()}>
                                        {category.type === 'pemasukan' ? '💰' : 
                                         category.type === 'pengeluaran' ? '💸' : '🔄'} {category.name}
                                    </option>
                                ))}
                            </select>
                            {errors.category_id && (
                                <p className="mt-1 text-sm text-red-600">{errors.category_id}</p>
                            )}
                        </div>

                        {/* Type Preview */}
                        {selectedCategory && (
                            <div className="bg-gray-50 rounded-lg p-4">
                                <div className="flex items-center space-x-2">
                                    <span className="text-sm text-gray-600">Jenis Transaksi:</span>
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                        selectedCategory.type === 'pemasukan' 
                                            ? 'bg-green-100 text-green-800'
                                            : selectedCategory.type === 'pengeluaran'
                                            ? 'bg-red-100 text-red-800'
                                            : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {selectedCategory.type === 'pemasukan' ? '💰 Pemasukan' :
                                         selectedCategory.type === 'pengeluaran' ? '💸 Pengeluaran' : '🔄 Pengembalian'}
                                    </span>
                                </div>
                            </div>
                        )}

                        {/* Description */}
                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                                Deskripsi <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="description"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.description ? 'border-red-300' : 'border-gray-300'
                                }`}
                                placeholder="Contoh: Penjualan produk, Pembelian bahan baku, dll"
                                required
                            />
                            {errors.description && (
                                <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                            )}
                        </div>

                        {/* Amount */}
                        <div>
                            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
                                Jumlah (Rp) <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="number"
                                id="amount"
                                value={data.amount}
                                onChange={(e) => setData('amount', e.target.value)}
                                className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.amount ? 'border-red-300' : 'border-gray-300'
                                }`}
                                placeholder="0"
                                min="0"
                                step="0.01"
                                required
                            />
                            {errors.amount && (
                                <p className="mt-1 text-sm text-red-600">{errors.amount}</p>
                            )}
                        </div>

                        {/* Transaction Date */}
                        <div>
                            <label htmlFor="transaction_date" className="block text-sm font-medium text-gray-700 mb-1">
                                Tanggal Transaksi <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="date"
                                id="transaction_date"
                                value={data.transaction_date}
                                onChange={(e) => setData('transaction_date', e.target.value)}
                                className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.transaction_date ? 'border-red-300' : 'border-gray-300'
                                }`}
                                max={new Date().toISOString().split('T')[0]}
                                required
                            />
                            {errors.transaction_date && (
                                <p className="mt-1 text-sm text-red-600">{errors.transaction_date}</p>
                            )}
                        </div>

                        {/* Notes */}
                        <div>
                            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                                Catatan (Opsional)
                            </label>
                            <textarea
                                id="notes"
                                value={data.notes}
                                onChange={(e) => setData('notes', e.target.value)}
                                className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.notes ? 'border-red-300' : 'border-gray-300'
                                }`}
                                rows={3}
                                placeholder="Catatan tambahan untuk transaksi ini..."
                            />
                            {errors.notes && (
                                <p className="mt-1 text-sm text-red-600">{errors.notes}</p>
                            )}
                        </div>

                        {/* Receipt File - Coming Soon */}
                        <div className="bg-gray-50 rounded-lg p-4">
                            <h4 className="font-medium text-gray-600 mb-2">📎 Upload Bukti Transaksi</h4>
                            <p className="text-sm text-gray-500">
                                Fitur upload bukti transaksi akan segera hadir. Sementara ini, Anda bisa menyimpan
                                file bukti secara terpisah dengan referensi nomor transaksi.
                            </p>
                        </div>

                        {/* Form Actions */}
                        <div className="flex justify-end space-x-3 pt-6 border-t">
                            <Link href="/transactions">
                                <Button variant="outline" type="button">
                                    ❌ Batal
                                </Button>
                            </Link>
                            <Button type="submit" disabled={processing} className="bg-blue-600 hover:bg-blue-700">
                                {processing ? '⏳ Menyimpan...' : '💾 Simpan Transaksi'}
                            </Button>
                        </div>
                    </form>
                </div>

                {/* Quick Tips */}
                <div className="mt-6 bg-blue-50 rounded-lg p-4">
                    <h3 className="font-medium text-blue-900 mb-2">💡 Tips:</h3>
                    <ul className="text-sm text-blue-800 space-y-1">
                        <li>• Pastikan kategori transaksi sesuai dengan jenis transaksi Anda</li>
                        <li>• Gunakan deskripsi yang jelas untuk memudahkan pencarian nanti</li>
                        <li>• Simpan nomor transaksi untuk referensi bukti fisik</li>
                        <li>• Tanggal transaksi tidak boleh lebih dari hari ini</li>
                    </ul>
                </div>
            </div>
        </AppLayout>
    );
}