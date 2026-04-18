<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\WebsiteSetting;
use Illuminate\Http\JsonResponse;

class PageController extends Controller
{
    public function show($slug): JsonResponse
    {
        try {
            $page = WebsiteSetting::where('slug', $slug)
                                  ->where('status', 'active')
                                  ->first();
            
            if (!$page) {
                return response()->json([
                    'success' => false,
                    'message' => 'Page not found'
                ], 404);
            }
            
            return response()->json([
                'success' => true,
                'data' => [
                    'id' => $page->id,
                    'title' => $page->title,
                    'content' => $page->content,
                    'slug' => $page->slug,
                    'meta_title' => $page->meta_title,
                    'meta_description' => $page->meta_description,
                    'status' => $page->status,
                    'created_at' => $page->created_at,
                    'updated_at' => $page->updated_at,
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch page: ' . $e->getMessage()
            ], 500);
        }
    }
}