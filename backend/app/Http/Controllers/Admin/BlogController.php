<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class BlogController extends Controller
{
    public function index(Request $request)
    {
        $query = Blog::query();
        
        if ($request->has('search') && $request->search) {
            $query->where('title', 'like', '%' . $request->search . '%')
                  ->orWhere('content', 'like', '%' . $request->search . '%');
        }
        
        if ($request->has('status') && $request->status) {
            $query->where('status', $request->status);
        }
        
        $blogs = $query->latest()->paginate(10);
        
        return view('admin.blogs.index', compact('blogs'));
    }

    public function create()
    {
        return view('admin.blogs.create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'excerpt' => 'nullable|string|max:500',
            'featured_image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'gallery_images.*' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'status' => 'required|in:draft,published',
            'published_at' => 'nullable|date',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string|max:500',
            'meta_keywords' => 'nullable|string|max:255',
        ]);

        // Handle featured image
        $featuredImage = null;
        if ($request->hasFile('featured_image')) {
            $imagePath = $request->file('featured_image')->store('blogs/featured', 'public');
            $featuredImage = Storage::url($imagePath);
        }

        // Handle gallery images
        $galleryImages = [];
        if ($request->hasFile('gallery_images')) {
            foreach ($request->file('gallery_images') as $galleryImage) {
                $galleryPath = $galleryImage->store('blogs/gallery', 'public');
                $galleryImages[] = Storage::url($galleryPath);
            }
        }

        Blog::create([
            'title' => $request->title,
            'slug' => Str::slug($request->title),
            'content' => $request->content,
            'excerpt' => $request->excerpt ?: Str::limit(strip_tags($request->content), 150),
            'featured_image' => $featuredImage,
            'gallery_images' => $galleryImages,
            'author' => $request->author ?? auth()->user()->name,
            'status' => $request->status,
            'published_at' => $request->status == 'published' ? ($request->published_at ?: now()) : null,
            'meta_title' => $request->meta_title,
            'meta_description' => $request->meta_description,
            'meta_keywords' => $request->meta_keywords,
        ]);

        return redirect()->route('admin.blogs.index')->with('success', 'Blog post created successfully.');
    }

    public function edit(Blog $blog)
    {
        return view('admin.blogs.edit', compact('blog'));
    }

    public function update(Request $request, Blog $blog)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'excerpt' => 'nullable|string|max:500',
            'featured_image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'gallery_images.*' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'status' => 'required|in:draft,published',
            'published_at' => 'nullable|date',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string|max:500',
            'meta_keywords' => 'nullable|string|max:255',
        ]);

        $data = [
            'title' => $request->title,
            'content' => $request->content,
            'excerpt' => $request->excerpt ?: Str::limit(strip_tags($request->content), 150),
            'status' => $request->status,
            'meta_title' => $request->meta_title,
            'meta_description' => $request->meta_description,
            'meta_keywords' => $request->meta_keywords,
        ];

        // Handle featured image
        if ($request->hasFile('featured_image')) {
            if ($blog->featured_image) {
                $oldImagePath = str_replace('/storage/', '', $blog->featured_image);
                Storage::disk('public')->delete($oldImagePath);
            }
            $imagePath = $request->file('featured_image')->store('blogs/featured', 'public');
            $data['featured_image'] = Storage::url($imagePath);
        }

        // Handle gallery images (append new ones)
        if ($request->hasFile('gallery_images')) {
            $existingGallery = $blog->gallery_images ?? [];
            $newGallery = [];
            foreach ($request->file('gallery_images') as $galleryImage) {
                $galleryPath = $galleryImage->store('blogs/gallery', 'public');
                $newGallery[] = Storage::url($galleryPath);
            }
            $data['gallery_images'] = array_merge($existingGallery, $newGallery);
        }

        // Handle published_at
        if ($request->status == 'published' && !$blog->published_at) {
            $data['published_at'] = $request->published_at ?: now();
        }

        $blog->update($data);

        return redirect()->route('admin.blogs.index')->with('success', 'Blog post updated successfully.');
    }

    public function destroy(Blog $blog)
    {
        // Delete featured image
        if ($blog->featured_image) {
            $imagePath = str_replace('/storage/', '', $blog->featured_image);
            Storage::disk('public')->delete($imagePath);
        }
        
        // Delete gallery images
        if ($blog->gallery_images && is_array($blog->gallery_images)) {
            foreach ($blog->gallery_images as $galleryImage) {
                $galleryPath = str_replace('/storage/', '', $galleryImage);
                Storage::disk('public')->delete($galleryPath);
            }
        }
        
        $blog->delete();
        
        return redirect()->route('admin.blogs.index')->with('success', 'Blog post deleted successfully.');
    }

    public function uploadImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048'
        ]);
        
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('blogs/content', 'public');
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
}