<?php

namespace Database\Seeders;

use App\Models\Organization;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class OrganizationSeeder extends Seeder
{
    /**
     * Run the database seeder.
     */
    public function run(): void
    {
        Organization::create([
            'name' => 'KeuanganKu',
            'address' => 'Jl. Contoh No. 123, Jakarta Selatan, DKI Jakarta',
            'phone' => '021-1234567',
            'email' => 'info@keuanganku.com',
            'description' => 'Sistem manajemen keuangan untuk bisnis kecil dan lembaga yang modern dan terpercaya.',
        ]);
    }
}