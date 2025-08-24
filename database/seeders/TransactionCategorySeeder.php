<?php

namespace Database\Seeders;

use App\Models\TransactionCategory;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TransactionCategorySeeder extends Seeder
{
    /**
     * Run the database seeder.
     */
    public function run(): void
    {
        $categories = [
            // Pemasukan
            [
                'name' => 'Penjualan Produk',
                'type' => 'pemasukan',
                'description' => 'Pendapatan dari penjualan produk utama',
                'is_active' => true,
            ],
            [
                'name' => 'Penjualan Jasa',
                'type' => 'pemasukan',
                'description' => 'Pendapatan dari layanan jasa',
                'is_active' => true,
            ],
            [
                'name' => 'Investasi',
                'type' => 'pemasukan',
                'description' => 'Pendapatan dari investasi',
                'is_active' => true,
            ],
            [
                'name' => 'Penjualan Aset',
                'type' => 'pemasukan',
                'description' => 'Pendapatan dari penjualan aset',
                'is_active' => true,
            ],
            [
                'name' => 'Pendapatan Lain-lain',
                'type' => 'pemasukan',
                'description' => 'Pendapatan dari sumber lainnya',
                'is_active' => true,
            ],
            
            // Pengeluaran
            [
                'name' => 'Pembelian Bahan Baku',
                'type' => 'pengeluaran',
                'description' => 'Pengeluaran untuk membeli bahan baku',
                'is_active' => true,
            ],
            [
                'name' => 'Gaji Karyawan',
                'type' => 'pengeluaran',
                'description' => 'Pengeluaran untuk gaji dan tunjangan karyawan',
                'is_active' => true,
            ],
            [
                'name' => 'Sewa Tempat',
                'type' => 'pengeluaran',
                'description' => 'Pengeluaran untuk sewa kantor atau toko',
                'is_active' => true,
            ],
            [
                'name' => 'Listrik & Air',
                'type' => 'pengeluaran',
                'description' => 'Pengeluaran untuk utilitas listrik dan air',
                'is_active' => true,
            ],
            [
                'name' => 'Marketing & Promosi',
                'type' => 'pengeluaran',
                'description' => 'Pengeluaran untuk kegiatan marketing dan promosi',
                'is_active' => true,
            ],
            [
                'name' => 'Transportasi',
                'type' => 'pengeluaran',
                'description' => 'Pengeluaran untuk transportasi dan pengiriman',
                'is_active' => true,
            ],
            [
                'name' => 'Perawatan & Maintenance',
                'type' => 'pengeluaran',
                'description' => 'Pengeluaran untuk perawatan peralatan',
                'is_active' => true,
            ],
            [
                'name' => 'Pajak',
                'type' => 'pengeluaran',
                'description' => 'Pengeluaran untuk pembayaran pajak',
                'is_active' => true,
            ],
            [
                'name' => 'Pengeluaran Lain-lain',
                'type' => 'pengeluaran',
                'description' => 'Pengeluaran lainnya',
                'is_active' => true,
            ],
            
            // Pengembalian
            [
                'name' => 'Retur Penjualan',
                'type' => 'pengembalian',
                'description' => 'Pengembalian dari retur penjualan',
                'is_active' => true,
            ],
            [
                'name' => 'Retur Pembelian',
                'type' => 'pengembalian',
                'description' => 'Pengembalian dari retur pembelian',
                'is_active' => true,
            ],
            [
                'name' => 'Refund',
                'type' => 'pengembalian',
                'description' => 'Pengembalian dana kepada pelanggan',
                'is_active' => true,
            ],
        ];

        foreach ($categories as $category) {
            TransactionCategory::create($category);
        }
    }
}