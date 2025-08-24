<?php

namespace Tests\Feature;

use App\Models\Transaction;
use App\Models\TransactionCategory;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    protected User $user;

    protected function setUp(): void
    {
        parent::setUp();
        
        $this->user = User::factory()->create([
            'role' => 'admin',
            'is_active' => true,
        ]);
    }

    public function test_authenticated_user_can_access_dashboard()
    {
        $this->actingAs($this->user)
            ->get('/dashboard')
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('dashboard'));
    }

    public function test_guest_cannot_access_dashboard()
    {
        $this->get('/dashboard')
            ->assertRedirect('/login');
    }

    public function test_dashboard_shows_financial_summary()
    {
        // Create some test transactions
        $pemasukanCategory = TransactionCategory::factory()->create(['type' => 'pemasukan']);
        $pengeluaranCategory = TransactionCategory::factory()->create(['type' => 'pengeluaran']);
        
        Transaction::factory()->create([
            'user_id' => $this->user->id,
            'category_id' => $pemasukanCategory->id,
            'amount' => 100000,
            'transaction_date' => now(),
        ]);
        
        Transaction::factory()->create([
            'user_id' => $this->user->id,
            'category_id' => $pengeluaranCategory->id,
            'amount' => 50000,
            'transaction_date' => now(),
        ]);

        $this->actingAs($this->user)
            ->get('/dashboard')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('dashboard')
                ->has('summary')
                ->has('recent_transactions')
                ->has('chart_data')
            );
    }
}