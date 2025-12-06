<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Hotel;

class DashboardController extends Controller
{
    public function index()
    {
        return view('dashboard', [
            'totalHotels'    => Hotel::count(),
            'activeHotels'   => Hotel::where('status', 'active')->count(),
            'inactiveHotels' => Hotel::where('status', 'inactive')->count(),
            'hotelsss'    => Hotel::latest()->take(5)->get(), // Change this line
        ]);
    }
}