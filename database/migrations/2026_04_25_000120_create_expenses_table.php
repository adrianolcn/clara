<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('expenses', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('municipality_id')->constrained()->cascadeOnDelete();
            $table->foreignId('supplier_id')->constrained()->cascadeOnDelete();
            $table->string('description');
            $table->string('category', 50)->index();
            $table->decimal('amount', 14, 2);
            $table->date('spent_at')->index();
            $table->string('source')->nullable();
            $table->timestamps();

            $table->index(['municipality_id', 'spent_at']);
            $table->index(['supplier_id', 'spent_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('expenses');
    }
};
