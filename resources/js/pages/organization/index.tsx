import React from 'react';
import { Head, Link } from '@inertiajs/react';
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
];

export default function OrganizationIndex({ organization }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Profil Organisasi - KeuanganKu" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">🏢 Profil Organisasi</h1>
                        <p className="text-gray-600 mt-1">Informasi lengkap tentang organisasi Anda</p>
                    </div>
                    <div className="mt-4 sm:mt-0">
                        <Link href="/organization/create">
                            <Button className="bg-blue-600 hover:bg-blue-700">
                                {organization ? '✏️ Edit Profil' : '➕ Setup Profil'}
                            </Button>
                        </Link>
                    </div>
                </div>

                {organization ? (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Organization Card */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-lg shadow p-6">
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0">
                                        {organization.logo ? (
                                            <img
                                                src={`/storage/${organization.logo}`}
                                                alt={organization.name}
                                                className="w-20 h-20 rounded-lg object-cover border-2 border-gray-200"
                                            />
                                        ) : (
                                            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                                                <span className="text-white text-2xl font-bold">
                                                    {organization.name.charAt(0)}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                    
                                    <div className="flex-1">
                                        <h2 className="text-xl font-bold text-gray-900 mb-2">
                                            {organization.name}
                                        </h2>
                                        
                                        {organization.description && (
                                            <p className="text-gray-600 mb-4">
                                                {organization.description}
                                            </p>
                                        )}
                                        
                                        <div className="space-y-2">
                                            {organization.address && (
                                                <div className="flex items-start space-x-2 text-gray-600">
                                                    <span className="text-lg mt-0.5">📍</span>
                                                    <span>{organization.address}</span>
                                                </div>
                                            )}
                                            
                                            {organization.phone && (
                                                <div className="flex items-center space-x-2 text-gray-600">
                                                    <span className="text-lg">📞</span>
                                                    <span>{organization.phone}</span>
                                                </div>
                                            )}
                                            
                                            {organization.email && (
                                                <div className="flex items-center space-x-2 text-gray-600">
                                                    <span className="text-lg">📧</span>
                                                    <span>{organization.email}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="space-y-4">
                            <div className="bg-white rounded-lg shadow p-6">
                                <div className="flex items-center space-x-3 mb-4">
                                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                        <span className="text-green-600 text-lg">✅</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Status Profil</h3>
                                        <p className="text-sm text-green-600">Lengkap</p>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600">
                                    Profil organisasi sudah diatur dengan baik
                                </p>
                            </div>

                            <div className="bg-white rounded-lg shadow p-6">
                                <div className="flex items-center space-x-3 mb-4">
                                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                        <span className="text-blue-600 text-lg">📊</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Laporan</h3>
                                        <p className="text-sm text-gray-600">Dapat diakses</p>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600">
                                    Informasi organisasi akan muncul di laporan
                                </p>
                            </div>

                            <div className="bg-white rounded-lg shadow p-6">
                                <div className="flex items-center space-x-3 mb-4">
                                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                        <span className="text-purple-600 text-lg">👥</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Tim</h3>
                                        <p className="text-sm text-gray-600">Multi-user</p>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600">
                                    Profil dapat dilihat oleh semua anggota tim
                                </p>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* No Organization Setup */
                    <div className="bg-white rounded-lg shadow p-12 text-center">
                        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <span className="text-4xl">🏢</span>
                        </div>
                        
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">
                            Belum Ada Profil Organisasi
                        </h2>
                        
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                            Setup profil organisasi untuk menampilkan informasi lengkap 
                            perusahaan atau lembaga Anda di sistem dan laporan.
                        </p>
                        
                        <div className="space-y-4">
                            <Link href="/organization/create">
                                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                                    🚀 Setup Profil Sekarang
                                </Button>
                            </Link>
                            
                            <div className="text-sm text-gray-500">
                                <p>Informasi yang dapat Anda tambahkan:</p>
                                <div className="flex flex-wrap justify-center gap-2 mt-2">
                                    <span className="bg-gray-100 px-2 py-1 rounded text-xs">📝 Nama</span>
                                    <span className="bg-gray-100 px-2 py-1 rounded text-xs">📍 Alamat</span>
                                    <span className="bg-gray-100 px-2 py-1 rounded text-xs">📞 Telepon</span>
                                    <span className="bg-gray-100 px-2 py-1 rounded text-xs">📧 Email</span>
                                    <span className="bg-gray-100 px-2 py-1 rounded text-xs">🖼️ Logo</span>
                                    <span className="bg-gray-100 px-2 py-1 rounded text-xs">📄 Deskripsi</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Features Info */}
                <div className="bg-blue-50 rounded-lg p-6">
                    <h3 className="font-semibold text-blue-900 mb-3">💡 Mengapa Setup Profil Organisasi?</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div className="flex items-start space-x-3">
                            <span className="text-blue-600 text-lg">📊</span>
                            <div>
                                <h4 className="font-medium text-blue-900">Laporan Profesional</h4>
                                <p className="text-sm text-blue-800">Informasi organisasi muncul di header laporan</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <span className="text-blue-600 text-lg">🎨</span>
                            <div>
                                <h4 className="font-medium text-blue-900">Branding Konsisten</h4>
                                <p className="text-sm text-blue-800">Logo dan identitas muncul di seluruh sistem</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <span className="text-blue-600 text-lg">📞</span>
                            <div>
                                <h4 className="font-medium text-blue-900">Kontak Mudah</h4>
                                <p className="text-sm text-blue-800">Tim dapat melihat informasi kontak perusahaan</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}