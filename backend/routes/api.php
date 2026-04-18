<?php

use App\Http\Controllers\Api\CustomerAuthController;
use App\Http\Controllers\Api\CustomerBookingController;
use App\Http\Controllers\Api\HotelController;
use App\Http\Controllers\Api\VehicleController;
use App\Http\Controllers\Api\PackageController;
use App\Http\Controllers\Api\PageController; // Add this import
use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;

// Public APIs
Route::get('/hotels', [HotelController::class, 'index']);
Route::get('/hotels/{id}', [HotelController::class, 'show']);
Route::get('/hotels/search', [HotelController::class, 'search']);
Route::get('/hotels/available', [HotelController::class, 'getAvailableHotels']);

Route::get('/vehicles', [VehicleController::class, 'index']);
Route::get('/vehicles/{id}', [VehicleController::class, 'show']);
Route::get('/vehicles/filter', [VehicleController::class, 'filter']);
Route::get('/vehicles/available', [VehicleController::class, 'getAvailableVehicles']);

Route::get('/packages', [PackageController::class, 'index']);
Route::get('/packages/{id}', [PackageController::class, 'show']);
Route::get('/packages/featured', [PackageController::class, 'featured']);
Route::get('/packages/filter', [PackageController::class, 'filter']);
Route::get('/packages/available', [PackageController::class, 'getAvailablePackages']);

// Blog Routes
Route::get('/blogs', [App\Http\Controllers\Api\BlogController::class, 'index']);
Route::get('/blogs/{slug}', [App\Http\Controllers\Api\BlogController::class, 'show']);
Route::get('/blogs/featured/recent', [App\Http\Controllers\Api\BlogController::class, 'featured']);

// Page Routes - Add these
Route::get('/pages/{slug}', [PageController::class, 'show']);

// Customer Authentication Routes
Route::post('/customer/register', [CustomerAuthController::class, 'register']);
Route::post('/customer/login', [CustomerAuthController::class, 'login']);

// Protected Customer Routes
Route::middleware('auth:sanctum')->group(function () {
    // Customer Profile
    Route::get('/customer/profile', [CustomerAuthController::class, 'profile']);
    Route::put('/customer/profile', [CustomerAuthController::class, 'updateProfile']);
    Route::put('/customer/change-password', [CustomerAuthController::class, 'changePassword']);
    Route::post('/customer/logout', [CustomerAuthController::class, 'logout']);
    
    // Customer Bookings
    Route::get('/customer/bookings', [CustomerBookingController::class, 'index']);
    Route::get('/customer/bookings/{id}', [CustomerBookingController::class, 'show']);
    Route::post('/customer/bookings', [CustomerBookingController::class, 'store']);
    Route::put('/customer/bookings/{id}/cancel', [CustomerBookingController::class, 'cancel']);
    Route::get('/customer/bookings/{id}/invoice', [CustomerBookingController::class, 'invoice']);
});

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});