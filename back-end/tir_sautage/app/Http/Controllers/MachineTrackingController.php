<?php

namespace App\Http\Controllers;

use App\Models\MachineTracking;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;

class MachineTrackingController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        try {
            // Validate input
            $validator = Validator::make($request->all(), [
                'machine_id' => 'required|exists:machines,id',
                'date' => 'required|date',
                'conducteur_matricule' => 'required|string',
                'conducteur_nom' => 'required|string',
                'panneau' => 'required|string',
                'tranche' => 'required|string',
                'niveau' => 'required|string',
                'profondeur_moyenne' => 'required|numeric',
                'espacement_maille' => 'nullable|numeric',
                'banquette_maille' => 'nullable|numeric',
                'nombre_ranges' => 'required|integer',
                'nombre_trous_par_range' => 'required|integer',
                'nombre_trous_par_poste' => 'required|integer',
                'heure_debut_marche' => 'nullable|string',
                'heure_fin_marche' => 'nullable|string',
                'poste' => 'nullable|string',
                'etat_machine' => 'nullable|string',
                'nature_arret' => 'nullable|string',
                'heure_debut_arret' => 'nullable|string',
                'heure_fin_arret' => 'nullable|string',
            ]);
            
            if ($validator->fails()) {
                Log::warning('Machine tracking validation failed', ['errors' => $validator->errors()]);
                return response()->json([
                    'success' => false,
                    'errors' => $validator->errors()
                ], 422);
            }
            
            // Calculate additional fields
            $data = $request->all();
            
            // Calculate heure_marche if heure_debut_marche and heure_fin_marche are provided
            if (!empty($data['heure_debut_marche']) && !empty($data['heure_fin_marche'])) {
                $start = strtotime($data['heure_debut_marche']);
                $end = strtotime($data['heure_fin_marche']);
                if ($start !== false && $end !== false) {
                    // If end is before start, assume shift crossed midnight
                    if ($end < $start) {
                        // Add 24 hours in seconds
                        $end += 24 * 3600;
                    }
                    $diff = $end - $start;
                    $data['heure_marche'] = round($diff / 3600, 2); // Convert seconds to hours
                    // Never show negative values
                    if ($data['heure_marche'] < 0) {
                        $data['heure_marche'] = 0;
                    }
                }
            }
            
            // Calculate duree_arret if heure_debut_arret and heure_fin_arret are provided
            if (!empty($data['heure_debut_arret']) && !empty($data['heure_fin_arret'])) {
                $start = strtotime($data['heure_debut_arret']);
                $end = strtotime($data['heure_fin_arret']);
                if ($start && $end) {
                    $data['duree_arret'] = round(($end - $start) / 3600, 2); // Convert seconds to hours
                }
            }
            
            // Calculate longueur_foree and largeur_foree if we have the necessary data
            if (isset($data['nombre_ranges']) && isset($data['espacement_maille'])) {
                $data['longueur_foree'] = $data['nombre_ranges'] * $data['espacement_maille'];
            }
            
            if (isset($data['nombre_trous_par_range']) && isset($data['banquette_maille'])) {
                $data['largeur_foree'] = $data['nombre_trous_par_range'] * $data['banquette_maille'];
            }
            
            // Calculate volume_fore if we have longueur_foree, largeur_foree, and profondeur_moyenne
            if (isset($data['longueur_foree']) && isset($data['largeur_foree']) && isset($data['profondeur_moyenne'])) {
                $data['volume_fore'] = $data['longueur_foree'] * $data['largeur_foree'] * $data['profondeur_moyenne'];
            }
            
            // Calculate metrage_foree if profondeur_moyenne is provided
            if (isset($data['profondeur_moyenne']) && isset($data['nombre_trous_par_poste'])) {
                $data['metrage_foree'] = $data['profondeur_moyenne'] * $data['nombre_trous_par_poste'];
            }
            
            // Calculate rendement_machine if heure_marche and metrage_foree are available
            if (isset($data['heure_marche']) && isset($data['metrage_foree']) && $data['heure_marche'] > 0) {
                $data['rendement_machine'] = $data['metrage_foree'] / $data['heure_marche'];
            }
            
            // Attempt database storage
            try {
                $machineTracking = MachineTracking::create($data);
                Log::info('Machine tracking data stored in database', ['id' => $machineTracking->id]);
                
                return response()->json([
                    'success' => true,
                    'message' => 'Machine tracking data stored successfully',
                    'data' => $machineTracking,
                    'storage_method' => 'database'
                ], 201);
            } catch (\Exception $dbError) {
                // Log database error
                Log::error('Failed to store machine tracking in database', [
                    'error' => $dbError->getMessage(),
                    'trace' => $dbError->getTraceAsString()
                ]);
                
                // Fallback to file-based storage
                $storageDir = 'machine_tracking';
                $fileName = 'tracking_' . date('Y-m-d_H-i-s') . '_' . uniqid() . '.json';
                
                // Ensure directory exists
                if (!Storage::exists($storageDir)) {
                    Storage::makeDirectory($storageDir);
                }
                
                // Store data as JSON
                $stored = Storage::put(
                    $storageDir . '/' . $fileName,
                    json_encode($data, JSON_PRETTY_PRINT)
                );
                
                if ($stored) {
                    Log::info('Machine tracking data stored in file', ['file' => $fileName]);
                    return response()->json([
                        'success' => true,
                        'message' => 'Machine tracking data stored in file (database storage failed)',
                        'data' => $data,
                        'file' => $fileName,
                        'storage_method' => 'file',
                        'db_error' => $dbError->getMessage()
                    ], 201);
                } else {
                    throw new \Exception('Failed to store data in file');
                }
            }
        } catch (\Exception $e) {
            // Log and handle any unexpected errors
            Log::error('Error storing machine tracking data', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
                'request' => $request->all()
            ]);
            
            return response()->json([
                'success' => false,
                'message' => 'Failed to store machine tracking data',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
