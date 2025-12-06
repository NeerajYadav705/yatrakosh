<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Hotel extends Model {
    use HasFactory;

    protected $fillable = ['name', 'location', 'description', 'price', 'image_url', 'pdf_url', 'status'];

    protected $casts = ['price' => 'decimal:2'];

    public function scopeActive($query) {
        return $query->where('status', 'active');
    }
}