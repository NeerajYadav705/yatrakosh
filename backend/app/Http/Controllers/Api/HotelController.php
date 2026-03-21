<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Hotel;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class HotelController extends Controller 
{
    public function index(Request $request): JsonResponse 
    {
        $query = Hotel::active();
        
        // Optional search
        if ($request->has('search') && $request->search) {
            $query->where('name', 'like', '%' . $request->search . '%')
                  ->orWhere('location', 'like', '%' . $request->search . '%');
        }
        
        // Optional location filter
        if ($request->has('location') && $request->location) {
            $query->where('location', 'like', '%' . $request->location . '%');
        }
        
        $hotels = $query->latest()->get();
        
        // Format image URLs
        $hotels->transform(function($hotel) {
            if ($hotel->image_url) {
                $hotel->image_url = asset($hotel->image_url);
            }
            if ($hotel->gallery_images && is_array($hotel->gallery_images)) {
                $hotel->gallery_images = array_map(function($img) {
                    return asset($img);
                }, $hotel->gallery_images);
            }
            return $hotel;
        });
        
        return response()->json(['success' => true, 'data' => $hotels]);
    }

    public function show($id): JsonResponse 
    {
        $hotel = Hotel::active()->find($id);
        
        if (!$hotel) {
            return response()->json(['success' => false, 'message' => 'Hotel not found'], 404);
        }
        
        // Format image URLs
        if ($hotel->image_url) {
            $hotel->image_url = asset($hotel->image_url);
        }
        
        // Format gallery images
        if ($hotel->gallery_images && is_array($hotel->gallery_images)) {
            $hotel->gallery_images = array_map(function($img) {
                return asset($img);
            }, $hotel->gallery_images);
        }
        
        // Format PDF URL
        if ($hotel->pdf_url) {
            $hotel->pdf_url = asset($hotel->pdf_url);
        }
        
        // Create amenities array
        $amenities = [];
        if ($hotel->wifi) $amenities[] = 'Free WiFi';
        if ($hotel->parking) $amenities[] = 'Free Parking';
        if ($hotel->restaurant) $amenities[] = 'Restaurant';
        if ($hotel->swimming_pool) $amenities[] = 'Swimming Pool';
        if ($hotel->gym) $amenities[] = 'Fitness Center / Gym';
        if ($hotel->spa) $amenities[] = 'Spa & Wellness Center';
        if ($hotel->room_service) $amenities[] = '24/7 Room Service';
        if ($hotel->airport_shuttle) $amenities[] = 'Airport Shuttle';
        
        $hotel->amenities = $amenities;
        $hotel->rating = $hotel->star_rating ?? 3;
        $hotel->reviews = rand(50, 500); // You can add reviews table later
        $hotel->fullDescription = $hotel->description;
        $hotel->checkIn = $hotel->check_in_time;
        $hotel->checkOut = $hotel->check_out_time;
        
        return response()->json(['success' => true, 'data' => $hotel]);
    }
}