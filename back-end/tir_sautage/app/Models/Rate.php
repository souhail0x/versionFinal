<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Rate extends Model
{
    use HasFactory;
    protected $fillable = [
        'R_17ms',
        'R_25ms',
        'R_42ms',
        'R_65ms',
        'R_100ms',
        'ligne_de_tir',
        'A_E_I',
        'observation',
    ];
}



