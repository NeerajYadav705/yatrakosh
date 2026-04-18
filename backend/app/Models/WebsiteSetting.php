<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class WebsiteSetting extends Model
{
    protected $fillable = [
        'key',
        'title',
        'content',
        'slug',
        'meta_title',
        'meta_description',
        'status',
        'order',
    ];

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($setting) {
            if (empty($setting->slug)) {
                $setting->slug = Str::slug($setting->title);
            }
            if (empty($setting->key)) {
                $setting->key = Str::slug($setting->title, '_');
            }
        });
    }

    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }
}