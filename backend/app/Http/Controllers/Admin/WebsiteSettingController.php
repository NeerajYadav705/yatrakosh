<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\WebsiteSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class WebsiteSettingController extends Controller
{
    public function index()
    {
        $settings = WebsiteSetting::orderBy('order')->get();
        return view('admin.settings.index', compact('settings'));
    }

    public function edit($key)
    {
        $setting = WebsiteSetting::where('key', $key)->firstOrFail();
        return view('admin.settings.edit', compact('setting'));
    }

    public function update(Request $request, $key)
    {
        $setting = WebsiteSetting::where('key', $key)->firstOrFail();
        
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string|max:500',
            'status' => 'required|in:active,inactive',
        ]);

        $setting->update([
            'title' => $request->title,
            'content' => $request->content,
            'meta_title' => $request->meta_title,
            'meta_description' => $request->meta_description,
            'status' => $request->status,
        ]);

        return redirect()->route('admin.settings.index')->with('success', $setting->title . ' updated successfully.');
    }

    public function uploadImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048'
        ]);
        
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('settings/content', 'public');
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