<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BlogController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Blog::published();
        
        if ($request->has('search') && $request->search) {
            $query->where('title', 'like', '%' . $request->search . '%')
                  ->orWhere('content', 'like', '%' . $request->search . '%');
        }
        
        $blogs = $query->latest('published_at')->paginate(12);
        
        // Format image URLs
        $blogs->getCollection()->transform(function($blog) {
            if ($blog->featured_image && !str_starts_with($blog->featured_image, 'http')) {
                $blog->featured_image = asset($blog->featured_image);
            }
            if ($blog->gallery_images && is_array($blog->gallery_images)) {
                $blog->gallery_images = array_map(function($img) {
                    return asset($img);
                }, $blog->gallery_images);
            }
            return $blog;
        });
        
        return response()->json([
            'success' => true,
            'data' => $blogs
        ]);
    }

    public function show($slug): JsonResponse
    {
        $blog = Blog::published()->where('slug', $slug)->first();
        
        if (!$blog) {
            return response()->json([
                'success' => false,
                'message' => 'Blog post not found'
            ], 404);
        }
        
        // Increment views
        $blog->incrementViews();
        
        // Format image URLs
        if ($blog->featured_image && !str_starts_with($blog->featured_image, 'http')) {
            $blog->featured_image = asset($blog->featured_image);
        }
        if ($blog->gallery_images && is_array($blog->gallery_images)) {
            $blog->gallery_images = array_map(function($img) {
                return asset($img);
            }, $blog->gallery_images);
        }
        
        return response()->json([
            'success' => true,
            'data' => $blog
        ]);
    }

    public function featured(): JsonResponse
    {
        $blogs = Blog::published()->latest('published_at')->limit(5)->get();
        
        $blogs->transform(function($blog) {
            if ($blog->featured_image && !str_starts_with($blog->featured_image, 'http')) {
                $blog->featured_image = asset($blog->featured_image);
            }
            return $blog;
        });
        
        return response()->json([
            'success' => true,
            'data' => $blogs
        ]);
    }
}