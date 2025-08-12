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
        Schema::create('machine_tracking_data', function (Blueprint $table) {
            $table->id();
            $table->foreignId('machine_id')->constrained();
            $table->date('date');
            $table->string('conducteur_matricule')->nullable();
            $table->string('conducteur_nom')->nullable();
            $table->string('panneau')->nullable();
            $table->string('tranche')->nullable();
            $table->string('niveau')->nullable();
            $table->decimal('profondeur_moyenne', 10, 2)->nullable();
            $table->integer('nombre_ranges')->nullable();
            $table->integer('nombre_trous_par_range')->nullable();
            $table->integer('nombre_trous_par_poste')->nullable();
            $table->timestamps();
        });
    }

    /**
     * 
     * 
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('machine_tracking_data');
    }
};
