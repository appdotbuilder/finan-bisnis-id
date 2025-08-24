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
        Schema::create('transaction_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Category name');
            $table->enum('type', ['pemasukan', 'pengeluaran', 'pengembalian'])->comment('Transaction type');
            $table->text('description')->nullable()->comment('Category description');
            $table->boolean('is_active')->default(true)->comment('Is category active');
            $table->timestamps();
            
            $table->index('type');
            $table->index('is_active');
            $table->index(['type', 'is_active']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transaction_categories');
    }
};