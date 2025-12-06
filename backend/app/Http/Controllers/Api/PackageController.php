<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Package;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PackageController extends Controller
{
    public function index(): JsonResponse
    {
        $packages = Package::active()->latest()->get();
        
        return response()->json([
            'success' => true,
            'data' => $packages,
            'message' => 'Packages retrieved successfully.'
        ]);
    }

    public function show($id): JsonResponse
    {
        $package = Package::active()->find($id);
        
        if (!$package) {
            return response()->json([
                'success' => false,
                'message' => 'Package not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $package,
            'message' => 'Package retrieved successfully.'
        ]);
    }

    public function featured(): JsonResponse
    {
        $packages = Package::active()->featured()->latest()->get();

        return response()->json([
            'success' => true,
            'data' => $packages,
            'message' => 'Featured packages retrieved successfully.'
        ]);
    }

    public function filter(Request $request): JsonResponse
    {
        $query = Package::active();

        if ($request->has('package_type') && $request->package_type) {
            $query->where('package_type', $request->package_type);
        }

        if ($request->has('destination') && $request->destination) {
            $query->where('destination', 'like', '%' . $request->destination . '%');
        }

        if ($request->has('min_duration') && $request->min_duration) {
            $query->where('duration_days', '>=', $request->min_duration);
        }

        if ($request->has('max_duration') && $request->max_duration) {
            $query->where('duration_days', '<=', $request->max_duration);
        }

        if ($request->has('max_price') && $request->max_price) {
            $query->where('price', '<=', $request->max_price);
        }

        $packages = $query->latest()->get();

        return response()->json([
            'success' => true,
            'data' => $packages,
            'message' => 'Packages filtered successfully.'
        ]);
    }
}