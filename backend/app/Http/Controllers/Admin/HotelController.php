<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Hotel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class HotelController extends Controller 
{
    public function index(Request $request) 
    {
        $query = Hotel::query();
        
        // Search functionality
        if ($request->has('search') && $request->search) {
            $query->where('name', 'like', '%' . $request->search . '%')
                  ->orWhere('location', 'like', '%' . $request->search . '%')
                  ->orWhere('description', 'like', '%' . $request->search . '%');
        }
        
        // Status filter
        if ($request->has('status') && $request->status) {
            $query->where('status', $request->status);
        }
        
        // Get paginated results (10 per page)
        $hotels = $query->latest()->paginate(10);
        
        return view('admin.hotels.index', compact('hotels'));
    }

    public function create() 
    {
        return view('admin.hotels.create');
    }

    public function store(Request $request) 
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'star_rating' => 'nullable|integer|min:1|max:5',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'gallery_images.*' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'pdf' => 'nullable|mimes:pdf|max:2048',
            'check_in_time' => 'nullable|string|max:255',
            'check_out_time' => 'nullable|string|max:255',
            'cancellation_policy' => 'nullable|string|max:500',
        ]);

        // Handle main image
        $imageUrl = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('hotels/images', 'public');
            $imageUrl = Storage::url($imagePath);
        }

        // Handle gallery images
        $galleryImages = [];
        if ($request->hasFile('gallery_images')) {
            foreach ($request->file('gallery_images') as $galleryImage) {
                $galleryPath = $galleryImage->store('hotels/gallery', 'public');
                $galleryImages[] = Storage::url($galleryPath);
            }
        }

        // Handle PDF
        $pdfUrl = null;
        if ($request->hasFile('pdf')) {
            $pdfPath = $request->file('pdf')->store('hotels/pdfs', 'public');
            $pdfUrl = Storage::url($pdfPath);
        }

        Hotel::create([
            'name' => $request->name,
            'location' => $request->location,
            'description' => $request->description,
            'price' => $request->price,
            'star_rating' => $request->star_rating ?? 3,
            'image_url' => $imageUrl,
            'gallery_images' => $galleryImages,
            'pdf_url' => $pdfUrl,
            'status' => $request->status ?? 'active',
            // Amenities
            'wifi' => $request->has('wifi'),
            'parking' => $request->has('parking'),
            'restaurant' => $request->has('restaurant'),
            'swimming_pool' => $request->has('swimming_pool'),
            'gym' => $request->has('gym'),
            'spa' => $request->has('spa'),
            'room_service' => $request->has('room_service'),
            'airport_shuttle' => $request->has('airport_shuttle'),
            // Additional Info
            'check_in_time' => $request->check_in_time ?? '2:00 PM',
            'check_out_time' => $request->check_out_time ?? '12:00 PM',
            'cancellation_policy' => $request->cancellation_policy ?? 'Free cancellation 24 hours before check-in',
        ]);

        return redirect()->route('admin.hotels.index')->with('success', 'Hotel created successfully.');
    }

    public function edit(Hotel $hotel) 
    {
        return view('admin.hotels.edit', compact('hotel'));
    }

    public function update(Request $request, Hotel $hotel) 
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'star_rating' => 'nullable|integer|min:1|max:5',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'gallery_images.*' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'pdf' => 'nullable|mimes:pdf|max:2048',
            'check_in_time' => 'nullable|string|max:255',
            'check_out_time' => 'nullable|string|max:255',
            'cancellation_policy' => 'nullable|string|max:500',
        ]);

        $data = [
            'name' => $request->name,
            'location' => $request->location,
            'description' => $request->description,
            'price' => $request->price,
            'star_rating' => $request->star_rating ?? 3,
            'status' => $request->status ?? 'active',
            // Amenities
            'wifi' => $request->has('wifi'),
            'parking' => $request->has('parking'),
            'restaurant' => $request->has('restaurant'),
            'swimming_pool' => $request->has('swimming_pool'),
            'gym' => $request->has('gym'),
            'spa' => $request->has('spa'),
            'room_service' => $request->has('room_service'),
            'airport_shuttle' => $request->has('airport_shuttle'),
            // Additional Info
            'check_in_time' => $request->check_in_time,
            'check_out_time' => $request->check_out_time,
            'cancellation_policy' => $request->cancellation_policy,
        ];

        // Handle main image
        if ($request->hasFile('image')) {
            // Delete old image
            if ($hotel->image_url) {
                $oldImagePath = str_replace('/storage/', '', $hotel->image_url);
                Storage::disk('public')->delete($oldImagePath);
            }
            $imagePath = $request->file('image')->store('hotels/images', 'public');
            $data['image_url'] = Storage::url($imagePath);
        }

        // Handle gallery images (append new ones)
        if ($request->hasFile('gallery_images')) {
            $existingGallery = $hotel->gallery_images ?? [];
            $newGallery = [];
            foreach ($request->file('gallery_images') as $galleryImage) {
                $galleryPath = $galleryImage->store('hotels/gallery', 'public');
                $newGallery[] = Storage::url($galleryPath);
            }
            $data['gallery_images'] = array_merge($existingGallery, $newGallery);
        }

        // Handle PDF
        if ($request->hasFile('pdf')) {
            // Delete old PDF
            if ($hotel->pdf_url) {
                $oldPdfPath = str_replace('/storage/', '', $hotel->pdf_url);
                Storage::disk('public')->delete($oldPdfPath);
            }
            $pdfPath = $request->file('pdf')->store('hotels/pdfs', 'public');
            $data['pdf_url'] = Storage::url($pdfPath);
        }

        $hotel->update($data);
        
        return redirect()->route('admin.hotels.index')->with('success', 'Hotel updated successfully.');
    }

    public function destroy(Hotel $hotel) 
    {
        // Delete main image
        if ($hotel->image_url) {
            $imagePath = str_replace('/storage/', '', $hotel->image_url);
            Storage::disk('public')->delete($imagePath);
        }
        
        // Delete gallery images
        if ($hotel->gallery_images && is_array($hotel->gallery_images)) {
            foreach ($hotel->gallery_images as $galleryImage) {
                $galleryPath = str_replace('/storage/', '', $galleryImage);
                Storage::disk('public')->delete($galleryPath);
            }
        }
        
        // Delete PDF
        if ($hotel->pdf_url) {
            $pdfPath = str_replace('/storage/', '', $hotel->pdf_url);
            Storage::disk('public')->delete($pdfPath);
        }
        
        $hotel->delete();
        
        return redirect()->route('admin.hotels.index')->with('success', 'Hotel deleted successfully.');
    }
    
    /**
     * Upload image from Summernote editor
     */
    public function uploadImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048'
        ]);
        
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('hotels/descriptions', 'public');
            $imageUrl = Storage::url($imagePath);
            
            return response()->json([
                'success' => true,
                'url' => asset($imageUrl)
            ]);
        }
        
        return response()->json([
            'success' => false,
            'message' => 'Failed to upload image'
        ], 400);
    }
    
    // Optional: Method to remove specific gallery image
    public function removeGalleryImage(Hotel $hotel, $index)
    {
        $galleryImages = $hotel->gallery_images ?? [];
        
        if (isset($galleryImages[$index])) {
            // Delete the image file
            $imagePath = str_replace('/storage/', '', $galleryImages[$index]);
            Storage::disk('public')->delete($imagePath);
            
            // Remove from array
            unset($galleryImages[$index]);
            $hotel->update(['gallery_images' => array_values($galleryImages)]);
            
            return response()->json(['success' => true]);
        }
        
        return response()->json(['success' => false], 404);
    }
}