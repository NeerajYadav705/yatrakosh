{{-- resources/views/admin/bookings/show.blade.php --}}
@extends('admin.layout.master')

@section('title', 'Booking Details')

@section('content')
<div class="space-y-6">
    <!-- Header -->
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        <div class="flex justify-between items-center">
            <div>
                <h1 class="text-2xl font-bold text-primary-900">Booking Details</h1>
                {{-- FIX: Changed $bookings to $booking --}}
                <p class="text-primary-600 mt-1">Booking Reference: {{ $booking->booking_reference }}</p>
            </div>
            <div class="flex space-x-3">
                <a href="{{ route('admin.bookings.edit', $booking->id) }}" 
                   class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200">
                    Edit Booking
                </a>
                <a href="{{ route('admin.bookings.index') }}" 
                   class="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200">
                    Back to List
                </a>
            </div>
        </div>
    </div>

    {{-- Rest of your show.blade.php content remains the same --}}
    <!-- Booking Details -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Customer Information -->
        <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
            <h3 class="text-lg font-semibold text-primary-800 mb-4">Customer Information</h3>
            <div class="space-y-3">
                <div>
                    <label class="text-sm font-medium text-primary-600">Name</label>
                    <p class="text-primary-900 font-semibold">{{ $booking->customer->name }}</p>
                </div>
                <div>
                    <label class="text-sm font-medium text-primary-600">Email</label>
                    <p class="text-primary-900">{{ $booking->customer->email }}</p>
                </div>
                <div>
                    <label class="text-sm font-medium text-primary-600">Phone</label>
                    <p class="text-primary-900">{{ $booking->customer->phone }}</p>
                </div>
                <div>
                    <label class="text-sm font-medium text-primary-600">Identity Type</label>
                    <p class="text-primary-900">{{ ucfirst(str_replace('_', ' ', $booking->customer->identity_type)) }}</p>
                </div>
                <div>
                    <label class="text-sm font-medium text-primary-600">Identity Number</label>
                    <p class="text-primary-900">{{ $booking->customer->identity_number }}</p>
                </div>
                @if($booking->customer->identity_proof)
                <div>
                    <label class="text-sm font-medium text-primary-600">Identity Proof</label>
                    <a href="{{ Storage::url($booking->customer->identity_proof) }}" 
                       target="_blank" 
                       class="text-blue-600 hover:text-blue-800 underline">
                        View Document
                    </a>
                </div>
                @endif
            </div>
        </div>

        <!-- Hotel Information -->
        <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
            <h3 class="text-lg font-semibold text-primary-800 mb-4">Hotel Information</h3>
            <div class="space-y-3">
                <div>
                    <label class="text-sm font-medium text-primary-600">Hotel Name</label>
                    <p class="text-primary-900 font-semibold">{{ $booking->hotel->name }}</p>
                </div>
                <div>
                    <label class="text-sm font-medium text-primary-600">Location</label>
                    <p class="text-primary-900">{{ $booking->hotel->location }}</p>
                </div>
                <div>
                    <label class="text-sm font-medium text-primary-600">Price per Night</label>
                    <p class="text-primary-900">${{ number_format($booking->hotel->price, 2) }}</p>
                </div>
                <div>
                    <label class="text-sm font-medium text-primary-600">Description</label>
                    <p class="text-primary-900 text-sm">{{ $booking->hotel->description }}</p>
                </div>
            </div>
        </div>

        <!-- Booking Information -->
        <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
            <h3 class="text-lg font-semibold text-primary-800 mb-4">Booking Information</h3>
            <div class="space-y-3">
                <div>
                    <label class="text-sm font-medium text-primary-600">Booking Status</label>
                    <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium 
                        {{ $booking->status == 'confirmed' ? 'bg-green-100 text-green-800' : 
                           ($booking->status == 'cancelled' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800') }}">
                        {{ ucfirst($booking->status) }}
                    </span>
                </div>
                <div>
                    <label class="text-sm font-medium text-primary-600">Check-in Date</label>
                    <p class="text-primary-900 font-semibold">{{ $booking->check_in->format('M d, Y') }}</p>
                </div>
                <div>
                    <label class="text-sm font-medium text-primary-600">Check-out Date</label>
                    <p class="text-primary-900 font-semibold">{{ $booking->check_out->format('M d, Y') }}</p>
                </div>
                <div>
                    <label class="text-sm font-medium text-primary-600">Number of Nights</label>
                    <p class="text-primary-900">{{ $booking->check_in->diffInDays($booking->check_out) }} nights</p>
                </div>
                <div>
                    <label class="text-sm font-medium text-primary-600">Number of Guests</label>
                    <p class="text-primary-900">{{ $booking->number_of_guests }}</p>
                </div>
                <div>
                    <label class="text-sm font-medium text-primary-600">Number of Rooms</label>
                    <p class="text-primary-900">{{ $booking->number_of_rooms }}</p>
                </div>
                <div>
                    <label class="text-sm font-medium text-primary-600">Total Amount</label>
                    <p class="text-primary-900 font-bold text-xl">${{ number_format($booking->total_amount, 2) }}</p>
                </div>
                @if($booking->special_requests)
                <div>
                    <label class="text-sm font-medium text-primary-600">Special Requests</label>
                    <p class="text-primary-900 text-sm bg-primary-50 p-3 rounded-lg">{{ $booking->special_requests }}</p>
                </div>
                @endif
            </div>
        </div>
    </div>

    <!-- Booking Timeline -->
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        <h3 class="text-lg font-semibold text-primary-800 mb-4">Booking Timeline</h3>
        <div class="flex items-center justify-between">
            <div class="text-center">
                <div class="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                    <i class="fas fa-check text-white text-sm"></i>
                </div>
                <p class="text-sm font-medium text-primary-900">Booking Created</p>
                <p class="text-xs text-primary-500">{{ $booking->created_at->format('M d, Y H:i') }}</p>
            </div>
            
            <div class="flex-1 h-1 bg-primary-200 mx-4"></div>
            
            <div class="text-center">
                <div class="w-8 h-8 {{ $booking->check_in <= now() ? 'bg-green-500' : 'bg-primary-200' }} rounded-full flex items-center justify-center mx-auto mb-2">
                    <i class="fas {{ $booking->check_in <= now() ? 'fa-check' : 'fa-calendar' }} text-white text-sm"></i>
                </div>
                <p class="text-sm font-medium text-primary-900">Check-in</p>
                <p class="text-xs text-primary-500">{{ $booking->check_in->format('M d, Y') }}</p>
            </div>
            
            <div class="flex-1 h-1 bg-primary-200 mx-4"></div>
            
            <div class="text-center">
                <div class="w-8 h-8 {{ $booking->check_out <= now() ? 'bg-green-500' : 'bg-primary-200' }} rounded-full flex items-center justify-center mx-auto mb-2">
                    <i class="fas {{ $booking->check_out <= now() ? 'fa-check' : 'fa-calendar' }} text-white text-sm"></i>
                </div>
                <p class="text-sm font-medium text-primary-900">Check-out</p>
                <p class="text-xs text-primary-500">{{ $booking->check_out->format('M d, Y') }}</p>
            </div>
        </div>
    </div>
</div>
@endsection