<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Package;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PackageController extends Controller
{
    public function index()
    {
        $packages = Package::latest()->get();
        return view('admin.packages.index', compact('packages'));
    }

    public function create()
    {
        return view('admin.packages.create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'destination' => 'required|string|max:255',
            'duration_days' => 'required|integer|min:1',
            'duration_nights' => 'required|integer|min:0',
            'price' => 'required|numeric|min:0',
            'discount_price' => 'nullable|numeric|min:0',
            'package_type' => 'required|string',
            'description' => 'required|string',
            'inclusions' => 'nullable|string',
            'exclusions' => 'nullable|string',
            'max_people' => 'required|integer|min:1',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'pdf' => 'nullable|mimes:pdf|max:5120',
            'gallery_images' => 'nullable|array',
            'gallery_images.*' => 'image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $packageData = $request->except(['image', 'pdf', 'gallery_images', 'itinerary']);

        // Handle main image upload
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('packages', 'public');
            $packageData['image_url'] = $imagePath;
        }

        // Handle PDF upload
        if ($request->hasFile('pdf')) {
            $pdfPath = $request->file('pdf')->store('packages/pdfs', 'public');
            $packageData['pdf_url'] = $pdfPath;
        }

        // Handle gallery images upload
        if ($request->hasFile('gallery_images')) {
            $galleryPaths = [];
            foreach ($request->file('gallery_images') as $image) {
                $galleryPaths[] = $image->store('packages/gallery', 'public');
            }
            $packageData['gallery_images'] = $galleryPaths;
        }

        // Handle itinerary
        if ($request->has('itinerary')) {
            $itinerary = [];
            foreach ($request->itinerary as $day) {
                if (!empty($day['title']) && !empty($day['description'])) {
                    $itinerary[] = [
                        'day' => $day['day'],
                        'title' => $day['title'],
                        'description' => $day['description'],
                        'meals' => $day['meals'] ?? '',
                        'accommodation' => $day['accommodation'] ?? ''
                    ];
                }
            }
            $packageData['itinerary'] = $itinerary;
        }

        // Convert boolean fields
        $packageData['featured'] = $request->has('featured');
        $packageData['hotel_included'] = $request->has('hotel_included');
        $packageData['meals_included'] = $request->has('meals_included');
        $packageData['transport_included'] = $request->has('transport_included');
        $packageData['guide_included'] = $request->has('guide_included');
        $packageData['activities_included'] = $request->has('activities_included');

        Package::create($packageData);

        return redirect()->route('admin.packages.index')
            ->with('success', 'Package created successfully.');
    }

    public function show(Package $package)
    {
        return view('admin.packages.show', compact('package'));
    }

    public function edit(Package $package)
    {
        return view('admin.packages.edit', compact('package'));
    }

    public function update(Request $request, Package $package)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'destination' => 'required|string|max:255',
            'duration_days' => 'required|integer|min:1',
            'duration_nights' => 'required|integer|min:0',
            'price' => 'required|numeric|min:0',
            'discount_price' => 'nullable|numeric|min:0',
            'package_type' => 'required|string',
            'description' => 'required|string',
            'inclusions' => 'nullable|string',
            'exclusions' => 'nullable|string',
            'max_people' => 'required|integer|min:1',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'pdf' => 'nullable|mimes:pdf|max:5120',
            'gallery_images' => 'nullable|array',
            'gallery_images.*' => 'image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $packageData = $request->except(['image', 'pdf', 'gallery_images', 'itinerary']);

        // Handle main image upload
        if ($request->hasFile('image')) {
            // Delete old image
            if ($package->image_url) {
                Storage::disk('public')->delete($package->image_url);
            }
            $imagePath = $request->file('image')->store('packages', 'public');
            $packageData['image_url'] = $imagePath;
        }

        // Handle PDF upload
        if ($request->hasFile('pdf')) {
            // Delete old PDF
            if ($package->pdf_url) {
                Storage::disk('public')->delete($package->pdf_url);
            }
            $pdfPath = $request->file('pdf')->store('packages/pdfs', 'public');
            $packageData['pdf_url'] = $pdfPath;
        }

        // Handle gallery images upload
        if ($request->hasFile('gallery_images')) {
            // Delete old gallery images
            if ($package->gallery_images) {
                foreach ($package->gallery_images as $oldImage) {
                    Storage::disk('public')->delete($oldImage);
                }
            }

            $galleryPaths = [];
            foreach ($request->file('gallery_images') as $image) {
                $galleryPaths[] = $image->store('packages/gallery', 'public');
            }
            $packageData['gallery_images'] = $galleryPaths;
        }

        // Handle itinerary
        if ($request->has('itinerary')) {
            $itinerary = [];
            foreach ($request->itinerary as $day) {
                if (!empty($day['title']) && !empty($day['description'])) {
                    $itinerary[] = [
                        'day' => $day['day'],
                        'title' => $day['title'],
                        'description' => $day['description'],
                        'meals' => $day['meals'] ?? '',
                        'accommodation' => $day['accommodation'] ?? ''
                    ];
                }
            }
            $packageData['itinerary'] = $itinerary;
        }

        // Convert boolean fields
        $packageData['featured'] = $request->has('featured');
        $packageData['hotel_included'] = $request->has('hotel_included');
        $packageData['meals_included'] = $request->has('meals_included');
        $packageData['transport_included'] = $request->has('transport_included');
        $packageData['guide_included'] = $request->has('guide_included');
        $packageData['activities_included'] = $request->has('activities_included');

        $package->update($packageData);

        return redirect()->route('admin.packages.index')
            ->with('success', 'Package updated successfully.');
    }

    public function destroy(Package $package)
    {
        // Delete images and PDF
        if ($package->image_url) {
            Storage::disk('public')->delete($package->image_url);
        }

        if ($package->pdf_url) {
            Storage::disk('public')->delete($package->pdf_url);
        }

        if ($package->gallery_images) {
            foreach ($package->gallery_images as $image) {
                Storage::disk('public')->delete($image);
            }
        }

        $package->delete();

        return redirect()->route('admin.packages.index')
            ->with('success', 'Package deleted successfully.');
    }
}