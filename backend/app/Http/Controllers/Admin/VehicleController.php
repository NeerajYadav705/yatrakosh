<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Vehicle;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class VehicleController extends Controller
{
    public function index()
    {
        $vehicles = Vehicle::latest()->get();
        return view('admin.vehicles.index', compact('vehicles'));
    }

    public function create()
    {
        return view('admin.vehicles.create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'brand' => 'required|string|max:255',
            'model' => 'required|string|max:255',
            'vehicle_type' => 'required|string',
            'fuel_type' => 'required|string',
            'seating_capacity' => 'required|integer',
            'price_per_day' => 'required|numeric|min:0',
            'price_per_hour' => 'nullable|numeric|min:0',
            'transmission' => 'required|string',
            'year' => 'required|integer|min:2010|max:' . date('Y'),
            'color' => 'required|string|max:255',
            'description' => 'required|string',
            'location' => 'required|string|max:255',
            'mileage' => 'nullable|integer',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'gallery_images' => 'nullable|array',
            'gallery_images.*' => 'image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $vehicleData = $request->except(['image', 'gallery_images']);

        // Handle main image upload
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('vehicles', 'public');
            $vehicleData['image_url'] = $imagePath;
        }

        // Handle gallery images upload
        if ($request->hasFile('gallery_images')) {
            $galleryPaths = [];
            foreach ($request->file('gallery_images') as $image) {
                $galleryPaths[] = $image->store('vehicles/gallery', 'public');
            }
            $vehicleData['gallery_images'] = $galleryPaths;
        }

        // Convert boolean fields
        $vehicleData['ac'] = $request->has('ac');
        $vehicleData['music_system'] = $request->has('music_system');
        $vehicleData['bluetooth'] = $request->has('bluetooth');
        $vehicleData['airbags'] = $request->has('airbags');

        Vehicle::create($vehicleData);

        return redirect()->route('admin.vehicles.index')
            ->with('success', 'Vehicle created successfully.');
    }

    public function show(Vehicle $vehicle)
    {
        return view('admin.vehicles.show', compact('vehicle'));
    }

    public function edit(Vehicle $vehicle)
    {
        return view('admin.vehicles.edit', compact('vehicle'));
    }

    public function update(Request $request, Vehicle $vehicle)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'brand' => 'required|string|max:255',
            'model' => 'required|string|max:255',
            'vehicle_type' => 'required|string',
            'fuel_type' => 'required|string',
            'seating_capacity' => 'required|integer',
            'price_per_day' => 'required|numeric|min:0',
            'price_per_hour' => 'nullable|numeric|min:0',
            'transmission' => 'required|string',
            'year' => 'required|integer|min:2010|max:' . date('Y'),
            'color' => 'required|string|max:255',
            'description' => 'required|string',
            'location' => 'required|string|max:255',
            'mileage' => 'nullable|integer',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'gallery_images' => 'nullable|array',
            'gallery_images.*' => 'image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $vehicleData = $request->except(['image', 'gallery_images']);

        // Handle main image upload
        if ($request->hasFile('image')) {
            // Delete old image
            if ($vehicle->image_url) {
                Storage::disk('public')->delete($vehicle->image_url);
            }
            $imagePath = $request->file('image')->store('vehicles', 'public');
            $vehicleData['image_url'] = $imagePath;
        }

        // Handle gallery images upload
        if ($request->hasFile('gallery_images')) {
            // Delete old gallery images
            if ($vehicle->gallery_images) {
                foreach ($vehicle->gallery_images as $oldImage) {
                    Storage::disk('public')->delete($oldImage);
                }
            }

            $galleryPaths = [];
            foreach ($request->file('gallery_images') as $image) {
                $galleryPaths[] = $image->store('vehicles/gallery', 'public');
            }
            $vehicleData['gallery_images'] = $galleryPaths;
        }

        // Convert boolean fields
        $vehicleData['ac'] = $request->has('ac');
        $vehicleData['music_system'] = $request->has('music_system');
        $vehicleData['bluetooth'] = $request->has('bluetooth');
        $vehicleData['airbags'] = $request->has('airbags');

        $vehicle->update($vehicleData);

        return redirect()->route('admin.vehicles.index')
            ->with('success', 'Vehicle updated successfully.');
    }

    public function destroy(Vehicle $vehicle)
    {
        // Delete images
        if ($vehicle->image_url) {
            Storage::disk('public')->delete($vehicle->image_url);
        }

        if ($vehicle->gallery_images) {
            foreach ($vehicle->gallery_images as $image) {
                Storage::disk('public')->delete($image);
            }
        }

        $vehicle->delete();

        return redirect()->route('admin.vehicles.index')
            ->with('success', 'Vehicle deleted successfully.');
    }
}