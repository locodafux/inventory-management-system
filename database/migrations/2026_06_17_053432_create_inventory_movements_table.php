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
        Schema::create('inventory_movements', function (Blueprint $table) {
            $table->id();
            $table->string('number')->unique();
            $table->foreignId('product_id')->constrained()->restrictOnDelete();
            $table->foreignId('warehouse_id')->constrained()->restrictOnDelete();
            $table->foreignId('stock_adjustment_id')->nullable()->constrained()->nullOnDelete();
            $table->decimal('quantity_before', 15, 2);
            $table->decimal('quantity_changed', 15, 2);
            $table->decimal('quantity_after', 15, 2);
            $table->string('type');
            $table->string('reference_number');
            $table->string('reference_type');
            $table->foreignId('performed_by')->constrained('users')->restrictOnDelete();
            $table->text('reason')->nullable();
            $table->text('notes')->nullable();
            $table->timestamp('moved_at');
            $table->timestamps();
            $table->index(['moved_at', 'type']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('inventory_movements');
    }
};
