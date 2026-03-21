<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Casts\Attribute;

class Hotel extends Model
{
    protected $fillable = [
        'name',
        'description',
        'location',
        'price',
        'star_rating',
        'image_url',
        'gallery_images',
        'pdf_url',
        'status',
        'wifi',
        'parking',
        'restaurant',
        'swimming_pool',
        'gym',
        'spa',
        'room_service',
        'airport_shuttle',
        'check_in_time',
        'check_out_time',
        'cancellation_policy',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'star_rating' => 'integer',
        'wifi' => 'boolean',
        'parking' => 'boolean',
        'restaurant' => 'boolean',
        'swimming_pool' => 'boolean',
        'gym' => 'boolean',
        'spa' => 'boolean',
        'room_service' => 'boolean',
        'airport_shuttle' => 'boolean',
        'gallery_images' => 'array',
    ];

    // Accessor for gallery images
    protected function galleryImages(): Attribute
    {
        return Attribute::make(
            get: fn ($value) => $value ? json_decode($value, true) : [],
            set: fn ($value) => json_encode($value),
        );
    }

    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    public function scopeSearch($query, $search)
    {
        if ($search) {
            return $query->where('name', 'like', "%{$search}%")
                         ->orWhere('location', 'like', "%{$search}%")
                         ->orWhere('description', 'like', "%{$search}%");
        }
        return $query;
    }

    // Get star rating as stars HTML
    public function getStarRatingHtmlAttribute()
    {
        $html = '';
        for ($i = 1; $i <= 5; $i++) {
            if ($i <= $this->star_rating) {
                $html .= '<i class="fas fa-star text-yellow-400"></i>';
            } else {
                $html .= '<i class="far fa-star text-gray-300"></i>';
            }
        }
        return $html;
    }

    // Get amenities list
    public function getAmenitiesListAttribute()
    {
        $amenities = [];
        if ($this->wifi) $amenities[] = 'Free WiFi';
        if ($this->parking) $amenities[] = 'Free Parking';
        if ($this->restaurant) $amenities[] = 'Restaurant';
        if ($this->swimming_pool) $amenities[] = 'Swimming Pool';
        if ($this->gym) $amenities[] = 'Gym';
        if ($this->spa) $amenities[] = 'Spa';
        if ($this->room_service) $amenities[] = 'Room Service';
        if ($this->airport_shuttle) $amenities[] = 'Airport Shuttle';
        return $amenities;
    }
}