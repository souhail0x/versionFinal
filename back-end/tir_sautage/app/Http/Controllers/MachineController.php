<?php

namespace App\Http\Controllers;

use App\Models\Machine;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MachineController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'model' => 'required|string|max:255',
            'manufacturer' => 'required|string|max:255',
            'year' => 'required|integer|min:1900|max:' . (date('Y') + 1),
            'type' => 'required|string|in:rotary,percussion,directional,other',
            'status' => 'required|string|in:operational,maintenance,repair,decommissioned',
            'capacity' => 'required|numeric|min:0',
            'max_drilling_depth' => 'required|numeric|min:0',
            'maintenance_schedule' => 'nullable|date',
            'last_maintenance_date' => 'nullable|date',
            'notes' => 'nullable|string',
        ]);
        
        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }
        
        $machine = Machine::create($request->all());
        
        return response()->json([
            'success' => true,
            'message' => 'Machine created successfully',
            'data' => $machine
        ], 201);
    }

}
