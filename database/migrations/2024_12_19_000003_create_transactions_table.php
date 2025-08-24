<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('category_id')->constrained('transaction_categories')->onDelete('cascade');
            $table->string('description')->comment('Transaction description');
            $table->decimal('amount', 15, 2)->comment('Transaction amount');
            $table->date('transaction_date')->comment('Transaction date');
            $table->text('notes')->nullable()->comment('Additional notes');
            $table->string('receipt_file')->nullable()->comment('Receipt file path');
            $table->timestamps();
            
            $table->index('user_id');
            $table->index('category_id');
            $table->index('transaction_date');
            $table->index(['transaction_date', 'category_id']);
            $table->index(['user_id', 'transaction_date']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};