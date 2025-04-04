<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Rate;

class RateController extends Controller
{
    public function index()
    {
        return response()->json(Rate::all());
    }

    public function store(Request $request)
    {
        $request->validate([
            'R_17ms' => 'required|integer',
            'R_25ms' => 'required|integer',
            'R_42ms' => 'required|integer',
            'R_65ms' => 'required|integer',
            'R_100ms' => 'required|integer',
            'ligne_de_tir' => 'required|integer',
            'A_E_I' => 'required|integer',
            'observation' => 'nullable|string',
        ]);

        $rate = Rate::create($request->all());
        return response()->json($rate, 201);
    }

    public function show($id)
    {
        return response()->json(Rate::find($id));
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'R_17ms' => 'required|integer',
            'R_25ms' => 'required|integer',
            'R_42ms' => 'required|integer',
            'R_65ms' => 'required|integer',
            'R_100ms' => 'required|integer',
            'ligne_de_tir' => 'required|integer',
            'A_E_I' => 'required|integer',
            'observation' => 'nullable|string',
        ]);

        $rate = Rate::find($id);
        $rate->update($request->all());
        return response()->json($rate, 200);
    }

    public function destroy($id)
    {
        Rate::destroy($id);
        return response()->json(null, 204);
    }
}

