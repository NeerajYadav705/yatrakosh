{{-- resources/views/admin/bookings/edit.blade.php --}}
@extends('admin.layout.master')

@section('title', 'Edit Booking')

@section('content')
<div class="space-y-6">
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        <h1 class="text-2xl font-bold text-primary-900">Edit Booking</h1>
        <p class="text-primary-600 mt-1">Booking Reference: {{ $booking->booking_reference }}</p>
    </div>

    <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        <form action="{{ route('admin.bookings.update', $booking->id) }}" method="POST">
            @csrf
            @method('PUT')
            
            <!-- Customer Information (Read-only) -->
            <div class="mb-8">
                <h3 class="text-lg font-semibold text-primary-800 mb-4">Customer Information</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-sm font-semibold text-primary-700 mb-2">Customer Name</label>
                        <input type="text" value="{{ $booking->customer->name }}" class="w-full border border-primary-300 rounded-lg px-4 py-2 bg-gray-50" readonly>
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-primary-700 mb-2">Email</label>
                        <input type="email" value="{{ $booking->customer->email }}" class="w-full border border-primary-300 rounded-lg px-4 py-2 bg-gray-50" readonly>
                    </div>
                </div>
            </div>

            <!-- Booking Details -->
            <div class="mb-8">
                <h3 class="text-lg font-semibold text-primary-800 mb-4">Booking Details</h3>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                    <div>
                        <label class="block text-sm font-semibold text-primary-700 mb-2">Select Hotel</label>
                        <select name="hotel_id" class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                            <option value="">Select a hotel</option>
                            @foreach($hotels as $hotel)
                                <option value="{{ $hotel->id }}" data-price="{{ $hotel->price }}" 
                                    {{ $booking->hotel_id == $hotel->id ? 'selected' : '' }}>
                                    {{ $hotel->name }} - ${{ $hotel->price }}/night
                                </option>
                            @endforeach
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-primary-700 mb-2">Booking Status</label>
                        <select name="status" class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                            <option value="confirmed" {{ $booking->status == 'confirmed' ? 'selected' : '' }}>Confirmed</option>
                            <option value="cancelled" {{ $booking->status == 'cancelled' ? 'selected' : '' }}>Cancelled</option>
                            <option value="completed" {{ $booking->status == 'completed' ? 'selected' : '' }}>Completed</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-primary-700 mb-2">Number of Guests</label>
                        <input type="number" name="number_of_guests" min="1" value="{{ $booking->number_of_guests }}" 
                               class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-primary-700 mb-2">Number of Rooms</label>
                        <input type="number" name="number_of_rooms" min="1" value="{{ $booking->number_of_rooms }}" 
                               class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-primary-700 mb-2">Check-in Date</label>
                        <input type="date" name="check_in" value="{{ $booking->check_in->format('Y-m-d') }}" 
                               class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-primary-700 mb-2">Check-out Date</label>
                        <input type="date" name="check_out" value="{{ $booking->check_out->format('Y-m-d') }}" 
                               class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    </div>
                </div>

                <div class="mb-4">
                    <label class="block text-sm font-semibold text-primary-700 mb-2">Special Requests</label>
                    <textarea name="special_requests" rows="3" class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">{{ $booking->special_requests }}</textarea>
                </div>

                <!-- Total Amount Display -->
                <div class="bg-primary-50 p-4 rounded-lg">
                    <div class="flex justify-between items-center">
                        <span class="text-lg font-semibold text-primary-800">Total Amount:</span>
                        <span id="total_amount_display" class="text-2xl font-bold text-green-600">
                            ${{ number_format($booking->total_amount, 2) }}
                        </span>
                    </div>
                </div>
            </div>

            <div class="flex justify-end space-x-4">
                <a href="{{ route('admin.bookings.index') }}" 
                   class="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200">
                    Cancel
                </a>
                <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200">
                    Update Booking
                </button>
            </div>
        </form>
    </div>
</div>

<script>
    // Calculate total amount
    function calculateTotalAmount() {
        const hotelSelect = document.querySelector('select[name="hotel_id"]');
        const checkIn = document.querySelector('input[name="check_in"]').value;
        const checkOut = document.querySelector('input[name="check_out"]').value;
        const rooms = document.querySelector('input[name="number_of_rooms"]').value;
        
        if (hotelSelect.value && checkIn && checkOut && rooms) {
            const hotelPrice = parseFloat(hotelSelect.selectedOptions[0].getAttribute('data-price'));
            const checkInDate = new Date(checkIn);
            const checkOutDate = new Date(checkOut);
            const nights = (checkOutDate - checkInDate) / (1000 * 60 * 60 * 24);
            const totalAmount = hotelPrice * parseInt(rooms) * nights;
            
            document.getElementById('total_amount_display').textContent = '$' + totalAmount.toFixed(2);
        }
    }

    // Add event listeners for calculation
    document.querySelector('select[name="hotel_id"]').addEventListener('change', calculateTotalAmount);
    document.querySelector('input[name="check_in"]').addEventListener('change', calculateTotalAmount);
    document.querySelector('input[name="check_out"]').addEventListener('change', calculateTotalAmount);
    document.querySelector('input[name="number_of_rooms"]').addEventListener('input', calculateTotalAmount);
</script>
@endsection