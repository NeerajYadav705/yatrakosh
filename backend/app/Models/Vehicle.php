<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Vehicle extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'brand',
        'model',
        'vehicle_type',
        'fuel_type',
        'seating_capacity',
        'price_per_day',
        'price_per_hour',
        'transmission',
        'year',
        'color',
        'features',
        'description',
        'image_url',
        'gallery_images',
        'status',
        'location',
        'mileage',
        'ac',
        'music_system',
        'bluetooth',
        'airbags',
        'bags_capacity'
    ];

    protected $casts = [
        'gallery_images' => 'array',
        'price_per_day' => 'decimal:2',
        'price_per_hour' => 'decimal:2',
        'ac' => 'boolean',
        'music_system' => 'boolean',
        'bluetooth' => 'boolean',
        'airbags' => 'boolean',
    ];

    public function scopeActive($query)
    {
        return $query->where('status', 'available');
    }

    public function getFeaturesArrayAttribute()
    {
        return $this->features ? explode(',', $this->features) : [];
    }

    public function getDailyPriceAttribute()
    {
        return '₹' . number_format($this->price_per_day, 2);
    }

    public function getHourlyPriceAttribute()
    {
        return $this->price_per_hour ? '₹' . number_format($this->price_per_hour, 2) . '/hour' : null;
    }
}