<?php

namespace Tests\Feature;

use App\Models\Transaction;
use App\Models\TransactionCategory;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TransactionTest extends TestCase
{
    use RefreshDatabase;

    protected User $user;
    protected TransactionCategory $category;

    protected function setUp(): void
    {
        parent::setUp();
        
        $this->user = User::factory()->create([
            'role' => 'admin',
            'is_active' => true,
        ]);
        
        $this->category = TransactionCategory::factory()->create([
            'type' => 'pemasukan',
            'is_active' => true,
        ]);
    }

    public function test_user_can_view_transactions_index()
    {
        $this->actingAs($this->user)
            ->get('/transactions')
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('transactions/index'));
    }

    public function test_user_can_view_create_transaction_form()
    {
        $this->actingAs($this->user)
            ->get('/transactions/create')
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('transactions/create'));
    }

    public function test_user_can_create_transaction()
    {
        $transactionData = [
            'category_id' => $this->category->id,
            'description' => 'Test transaction',
            'amount' => 100000,
            'transaction_date' => now()->format('Y-m-d'),
            'notes' => 'Test notes',
        ];

        $this->actingAs($this->user)
            ->post('/transactions', $transactionData)
            ->assertRedirect('/transactions');

        $this->assertDatabaseHas('transactions', [
            'user_id' => $this->user->id,
            'category_id' => $this->category->id,
            'description' => 'Test transaction',
            'amount' => 100000,
        ]);
    }

    public function test_transaction_requires_valid_data()
    {
        $this->actingAs($this->user)
            ->post('/transactions', [])
            ->assertSessionHasErrors(['category_id', 'description', 'amount', 'transaction_date']);
    }

    public function test_user_can_view_transaction()
    {
        $transaction = Transaction::factory()->create([
            'user_id' => $this->user->id,
            'category_id' => $this->category->id,
        ]);

        $this->actingAs($this->user)
            ->get("/transactions/{$transaction->id}")
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('transactions/show'));
    }

    public function test_user_can_delete_transaction()
    {
        $transaction = Transaction::factory()->create([
            'user_id' => $this->user->id,
            'category_id' => $this->category->id,
        ]);

        $this->actingAs($this->user)
            ->delete("/transactions/{$transaction->id}")
            ->assertRedirect('/transactions');

        $this->assertDatabaseMissing('transactions', [
            'id' => $transaction->id,
        ]);
    }
}