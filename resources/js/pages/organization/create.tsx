import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { type BreadcrumbItem } from '@/types';

interface Organization {
    id: number;
    name: string;
    address?: string;
    phone?: string;
    email?: string;
    description?: string;
    logo?: string;
}

interface Props {
    organization?: Organization;
    [key: string]: unknown;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Profil Organisasi',
        href: '/organization',
    },
    {
        title: 'Setup Profil',
        href: '/organization/create',
    },
];

export default function CreateOrganization({ organization }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        name: organization?.name || '',
        address: organization?.address || '',
        phone: organization?.phone || '',
        email: organization?.email || '',
        description: organization?.description || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('organization.store'));
    };

    const isEditing = !!organization;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`${isEditing ? 'Edit' : 'Setup'} Profil Organisasi - KeuanganKu`} />
            
            <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-gray-900">
                            {isEditing ? '✏️ Edit Profil Organisasi' : '🚀 Setup Profil Organisasi'}
                        </h1>
                        <p className="text-gray-600 mt-1">
                            {isEditing ? 'Perbarui informasi organisasi Anda' : 'Lengkapi informasi organisasi untuk tampil di laporan'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Organization Name */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                Nama Organisasi <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.name ? 'border-red-300' : 'border-gray-300'
                                }`}
                                placeholder="Contoh: PT. KeuanganKu Indonesia"
                                required
                            />
                            {errors.name && (
                                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                            )}
                        </div>

                        {/* Address */}
                        <div>
                            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                                Alamat Lengkap
                            </label>
                            <textarea
                                id="address"
                                value={data.address}
                                onChange={(e) => setData('address', e.target.value)}
                                className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.address ? 'border-red-300' : 'border-gray-300'
                                }`}
                                rows={3}
                                placeholder="Jl. Contoh No. 123, Kelurahan, Kecamatan, Kota, Provinsi, Kode Pos"
                            />
                            {errors.address && (
                                <p className="mt-1 text-sm text-red-600">{errors.address}</p>
                            )}
                        </div>

                        {/* Phone and Email */}
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                                    Nomor Telepon
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    value={data.phone}
                                    onChange={(e) => setData('phone', e.target.value)}
                                    className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        errors.phone ? 'border-red-300' : 'border-gray-300'
                                    }`}
                                    placeholder="021-1234567"
                                />
                                {errors.phone && (
                                    <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        errors.email ? 'border-red-300' : 'border-gray-300'
                                    }`}
                                    placeholder="info@organisasi.com"
                                />
                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                                )}
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                                Deskripsi Singkat
                            </label>
                            <textarea
                                id="description"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.description ? 'border-red-300' : 'border-gray-300'
                                }`}
                                rows={3}
                                placeholder="Ceritakan singkat tentang organisasi, bidang usaha, atau visi misi..."
                            />
                            {errors.description && (
                                <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                            )}
                        </div>

                        {/* Current Logo */}
                        {organization?.logo && (
                            <div className="bg-gray-50 rounded-lg p-4">
                                <h4 className="font-medium text-gray-900 mb-3">🖼️ Logo Saat Ini</h4>
                                <div className="flex items-center space-x-4">
                                    <img
                                        src={`/storage/${organization.logo}`}
                                        alt="Logo Organisasi"
                                        className="w-16 h-16 rounded-lg object-cover border-2 border-gray-200"
                                    />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Logo Aktif</p>
                                        <p className="text-xs text-gray-500">Upload logo baru akan mengganti yang ada</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Logo Upload - Coming Soon */}
                        <div className="bg-gray-50 rounded-lg p-4">
                            <h4 className="font-medium text-gray-600 mb-2">🖼️ Upload Logo Organisasi</h4>
                            <p className="text-sm text-gray-500">
                                Fitur upload logo akan segera hadir. Sementara ini, sistem akan menggunakan
                                inisial nama organisasi sebagai logo default.
                            </p>
                        </div>

                        {/* Form Actions */}
                        <div className="flex justify-end space-x-3 pt-6 border-t">
                            <Link href="/organization">
                                <Button variant="outline" type="button">
                                    ❌ Batal
                                </Button>
                            </Link>
                            <Button type="submit" disabled={processing} className="bg-blue-600 hover:bg-blue-700">
                                {processing ? '⏳ Menyimpan...' : (isEditing ? '💾 Perbarui Profil' : '🚀 Simpan Profil')}
                            </Button>
                        </div>
                    </form>
                </div>

                {/* Information */}
                <div className="mt-6 bg-blue-50 rounded-lg p-6">
                    <h3 className="font-semibold text-blue-900 mb-3">ℹ️ Informasi Penting</h3>
                    <div className="space-y-2 text-sm text-blue-800">
                        <p>• Informasi organisasi akan muncul di header semua laporan yang dihasilkan</p>
                        <p>• Logo akan ditampilkan di dashboard dan laporan untuk branding yang konsisten</p>
                        <p>• Semua anggota tim dapat melihat informasi organisasi ini</p>
                        <p>• Data dapat diubah kapan saja oleh Super Admin</p>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}