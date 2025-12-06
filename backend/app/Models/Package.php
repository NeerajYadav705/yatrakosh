<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Package extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'destination',
        'duration_days',
        'duration_nights',
        'price',
        'discount_price',
        'package_type',
        'description',
        'inclusions',
        'exclusions',
        'itinerary',
        'image_url',
        'gallery_images',
        'pdf_url',
        'status',
        'max_people',
        'featured',
        'hotel_included',
        'meals_included',
        'transport_included',
        'guide_included',
        'activities_included'
    ];

    protected $casts = [
        'gallery_images' => 'array',
        'itinerary' => 'array',
        'price' => 'decimal:2',
        'discount_price' => 'decimal:2',
        'featured' => 'boolean',
        'hotel_included' => 'boolean',
        'meals_included' => 'boolean',
        'transport_included' => 'boolean',
        'guide_included' => 'boolean',
        'activities_included' => 'boolean',
    ];

    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    public function scopeFeatured($query)
    {
        return $query->where('featured', true);
    }

    public function getDurationAttribute()
    {
        return "{$this->duration_days} Days / {$this->duration_nights} Nights";
    }

    public function getFinalPriceAttribute()
    {
        return $this->discount_price ?: $this->price;
    }

    public function getDiscountPercentageAttribute()
    {
        if ($this->discount_price && $this->price > 0) {
            return round((($this->price - $this->discount_price) / $this->price) * 100);
        }
        return 0;
    }

    public function getInclusionsArrayAttribute()
    {
        return $this->inclusions ? explode(',', $this->inclusions) : [];
    }

    public function getExclusionsArrayAttribute()
    {
        return $this->exclusions ? explode(',', $this->exclusions) : [];
    }
}