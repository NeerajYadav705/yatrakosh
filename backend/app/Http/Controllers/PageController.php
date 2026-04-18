<?php

namespace App\Http\Controllers;

use App\Models\WebsiteSetting;
use Illuminate\Http\Request;

class PageController extends Controller
{
    public function show($slug)
    {
        $page = WebsiteSetting::where('slug', $slug)->where('status', 'active')->firstOrFail();
        return view('pages.dynamic', compact('page'));
    }

    public function contactUs()
    {
        $page = WebsiteSetting::where('key', 'contact_us')->where('status', 'active')->firstOrFail();
        return view('pages.dynamic', compact('page'));
    }

    public function bookingGuide()
    {
        $page = WebsiteSetting::where('key', 'booking_guide')->where('status', 'active')->firstOrFail();
        return view('pages.dynamic', compact('page'));
    }

    public function faqs()
    {
        $page = WebsiteSetting::where('key', 'faqs')->where('status', 'active')->firstOrFail();
        return view('pages.dynamic', compact('page'));
    }

    public function privacyPolicy()
    {
        $page = WebsiteSetting::where('key', 'privacy_policy')->where('status', 'active')->firstOrFail();
        return view('pages.dynamic', compact('page'));
    }

    public function termsOfService()
    {
        $page = WebsiteSetting::where('key', 'terms_of_service')->where('status', 'active')->firstOrFail();
        return view('pages.dynamic', compact('page'));
    }
}