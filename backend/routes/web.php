<?php

use App\Http\Controllers\Admin\BlogController;
use App\Http\Controllers\Admin\BookingController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\HotelController;
use App\Http\Controllers\Admin\PackageController;
use App\Http\Controllers\Admin\VehicleController;
use App\Http\Controllers\Admin\WebsiteSettingController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/dashboard', function () {
    return view('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    // User Profile
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Admin Routes
    Route::middleware('admin')->prefix('admin')->name('admin.')->group(function () {
        Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

        Route::resource('hotels', HotelController::class);
        Route::resource('vehicles', VehicleController::class);
        Route::resource('packages', PackageController::class);
        Route::resource('bookings', BookingController::class);

        // Image upload route for Summernote editor
        Route::post('upload-image', [HotelController::class, 'uploadImage'])->name('upload.image');

        // Only add these additional routes if you need them for specific functionality
        Route::get('/customers/{id}/details', [BookingController::class, 'getCustomerDetails'])->name('customers.details');
        Route::post('/bookings/calculate-amount', [BookingController::class, 'calculateAmount'])->name('bookings.calculate-amount');

        Route::resource('blogs', BlogController::class);
        Route::post('blogs/upload-image', [BlogController::class, 'uploadImage'])->name('blogs.upload-image');
        Route::delete('blogs/{blog}/remove-featured', [BlogController::class, 'removeFeaturedImage'])->name('blogs.remove-featured');
        Route::delete('blogs/{blog}/remove-gallery', [BlogController::class, 'removeGalleryImage'])->name('blogs.remove-gallery');

        Route::resource('settings',   WebsiteSettingController::class)->except(['create', 'store', 'destroy']);
        Route::post('settings/upload-image', [WebsiteSettingController::class, 'uploadImage'])->name('settings.upload-image');
    });
});


// CSRF Cookie route for SPA authentication
Route::get('/sanctum/csrf-cookie', function () {
    return response()->json(['message' => 'CSRF cookie set']);
});

require __DIR__ . '/auth.php';