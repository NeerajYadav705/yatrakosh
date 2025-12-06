<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Vehicle;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class VehicleController extends Controller
{
    public function index(): JsonResponse
    {
        $vehicles = Vehicle::active()->latest()->get();
        
        return response()->json([
            'success' => true,
            'data' => $vehicles,
            'message' => 'Vehicles retrieved successfully.'
        ]);
    }

    public function show($id): JsonResponse
    {
        $vehicle = Vehicle::active()->find($id);
        
        if (!$vehicle) {
            return response()->json([
                'success' => false,
                'message' => 'Vehicle not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $vehicle,
            'message' => 'Vehicle retrieved successfully.'
        ]);
    }

    public function filter(Request $request): JsonResponse
    {
        $query = Vehicle::active();

        if ($request->has('vehicle_type') && $request->vehicle_type) {
            $query->where('vehicle_type', $request->vehicle_type);
        }

        if ($request->has('fuel_type') && $request->fuel_type) {
            $query->where('fuel_type', $request->fuel_type);
        }

        if ($request->has('seating_capacity') && $request->seating_capacity) {
            $query->where('seating_capacity', $request->seating_capacity);
        }

        if ($request->has('transmission') && $request->transmission) {
            $query->where('transmission', $request->transmission);
        }

        $vehicles = $query->latest()->get();

        return response()->json([
            'success' => true,
            'data' => $vehicles,
            'message' => 'Vehicles filtered successfully.'
        ]);
    }
}