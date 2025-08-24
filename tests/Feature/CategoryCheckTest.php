<?php

namespace Tests\Feature;

use App\Models\TransactionCategory;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CategoryCheckTest extends TestCase
{
    use RefreshDatabase;

    public function test_categories_are_available_on_create_transaction_page()
    {
        // Create a user
        $user = User::factory()->create([
            'role' => 'admin',
            'is_active' => true,
        ]);
        
        // Create some categories
        TransactionCategory::factory()->create([
            'name' => 'Test Pemasukan',
            'type' => 'pemasukan',
            'is_active' => true,
        ]);
        
        TransactionCategory::factory()->create([
            'name' => 'Test Pengeluaran', 
            'type' => 'pengeluaran',
            'is_active' => true,
        ]);

        // Visit the create transaction page
        $response = $this->actingAs($user)
            ->get('/transactions/create');

        // Assert the page loads correctly
        $response->assertOk()
            ->assertInertia(function ($page) {
                $page->component('transactions/create')
                     ->has('categories', 2)
                     ->where('categories.0.name', 'Test Pemasukan')
                     ->where('categories.1.name', 'Test Pengeluaran');
            });
    }

    public function test_seeded_categories_exist()
    {
        $this->seed(\Database\Seeders\TransactionCategorySeeder::class);
        
        $categories = TransactionCategory::active()->get();
        
        $this->assertGreaterThan(0, $categories->count());
        
        // Check for specific seeded categories
        $this->assertTrue($categories->contains('name', 'Penjualan Produk'));
        $this->assertTrue($categories->contains('name', 'Pembelian Bahan Baku'));
    }
}