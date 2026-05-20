<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('transparency_alerts', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('municipality_id')->constrained()->cascadeOnDelete();
            $table->string('title');
            $table->text('description');
            $table->string('severity', 20)->index();
            $table->string('type', 50)->index();
            $table->string('status', 30)->index();
            $table->timestamp('detected_at')->index();
            $table->timestamps();

            $table->index(['municipality_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('transparency_alerts');
    }
};
