<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::create('rates', function (Blueprint $table) {
            $table->id();
            $table->integer('R_17ms');
            $table->integer('R_25ms');
            $table->integer('R_42ms');
            $table->integer('R_65ms');
            $table->integer('R_100ms');
            $table->integer('ligne_de_tir');
            $table->integer('A_E_I');
            $table->text('observation');
            $table->timestamps();
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rates');
    }
};
