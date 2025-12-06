{{-- resources/views/admin/bookings/create.blade.php --}}
@extends('admin.layout.master')

@section('title', 'Create New Booking')

@section('content')
<div class="space-y-6">
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        <h1 class="text-2xl font-bold text-primary-900">Create New Booking</h1>
        <p class="text-primary-600 mt-1">Create a new hotel booking for customer</p>
    </div>

    <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        <form action="{{ route('admin.bookings.store') }}" method="POST" enctype="multipart/form-data" id="bookingForm">
            @csrf
            <!-- Change default to "new" since you don't have existing customers -->
            <input type="hidden" name="customer_type" id="customer_type_field" value="new">

            <!-- Customer Selection -->
            <div class="mb-8">
                <h3 class="text-lg font-semibold text-primary-800 mb-4">Customer Information</h3>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                    <div>
                        <label class="flex items-center">
                            <input type="radio" name="customer_type_radio" value="existing" class="mr-2"
                                id="existing_customer_radio">
                            <span class="text-primary-700 font-semibold">Existing Customer</span>
                        </label>
                    </div>
                    <div>
                        <label class="flex items-center">
                            <input type="radio" name="customer_type_radio" value="new" checked class="mr-2" id="new_customer_radio">
                            <span class="text-primary-700 font-semibold">New Customer</span>
                        </label>
                    </div>
                </div>

                <!-- Existing Customer Fields -->
                <div id="existing_customer_section" class="hidden">
                    <div class="mb-4">
                        <label class="block text-sm font-semibold text-primary-700 mb-2">Select Customer</label>
                        <select name="existing_customer_id"
                            class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="">Select a customer</option>
                            @foreach($customers as $customer)
                                <option value="{{ $customer->id }}">{{ $customer->name }} - {{ $customer->email }} -
                                    {{ $customer->phone }}</option>
                            @endforeach
                        </select>
                        @if($customers->isEmpty())
                        <p class="text-yellow-600 text-sm mt-2">
                            <i class="fas fa-exclamation-triangle mr-1"></i>
                            No existing customers found. Please create a new customer.
                        </p>
                        @endif
                        @error('existing_customer_id')
                            <p class="text-red-500 text-sm mt-1">{{ $message }}</p>
                        @enderror
                    </div>
                </div>

                <!-- New Customer Fields -->
                <div id="new_customer_section">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                        <div>
                            <label class="block text-sm font-semibold text-primary-700 mb-2">Full Name *</label>
                            <input type="text" name="name" required
                                class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                value="{{ old('name') }}">
                            @error('name')
                                <p class="text-red-500 text-sm mt-1">{{ $message }}</p>
                            @enderror
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-primary-700 mb-2">Email *</label>
                            <input type="email" name="email" required
                                class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                value="{{ old('email') }}">
                            @error('email')
                                <p class="text-red-500 text-sm mt-1">{{ $message }}</p>
                            @enderror
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-primary-700 mb-2">Phone *</label>
                            <input type="text" name="phone" required
                                class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                value="{{ old('phone') }}">
                            @error('phone')
                                <p class="text-red-500 text-sm mt-1">{{ $message }}</p>
                            @enderror
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-primary-700 mb-2">Identity Type *</label>
                            <select name="identity_type" required
                                class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="">Select Identity Type</option>
                                <option value="aadhar" {{ old('identity_type') == 'aadhar' ? 'selected' : '' }}>Aadhar Card</option>
                                <option value="pan" {{ old('identity_type') == 'pan' ? 'selected' : '' }}>PAN Card</option>
                                <option value="passport" {{ old('identity_type') == 'passport' ? 'selected' : '' }}>Passport</option>
                                <option value="driving_license" {{ old('identity_type') == 'driving_license' ? 'selected' : '' }}>Driving License</option>
                            </select>
                            @error('identity_type')
                                <p class="text-red-500 text-sm mt-1">{{ $message }}</p>
                            @enderror
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-primary-700 mb-2">Identity Number *</label>
                            <input type="text" name="identity_number" required
                                class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                value="{{ old('identity_number') }}">
                            @error('identity_number')
                                <p class="text-red-500 text-sm mt-1">{{ $message }}</p>
                            @enderror
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-primary-700 mb-2">Identity Proof (Upload)</label>
                            <input type="file" name="identity_proof"
                                class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            @error('identity_proof')
                                <p class="text-red-500 text-sm mt-1">{{ $message }}</p>
                            @enderror
                        </div>
                    </div>
                </div>
            </div>

            <!-- Booking Details -->
            <div class="mb-8">
                <h3 class="text-lg font-semibold text-primary-800 mb-4">Booking Details</h3>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                    <div>
                        <label class="block text-sm font-semibold text-primary-700 mb-2">Select Hotel *</label>
                        <select name="hotel_id" required
                            class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="">Select a hotel</option>
                            @foreach($hotels as $hotel)
                                <option value="{{ $hotel->id }}" data-price="{{ $hotel->price }}"
                                    {{ old('hotel_id') == $hotel->id ? 'selected' : '' }}>
                                    {{ $hotel->name }} - ${{ $hotel->price }}/night
                                </option>
                            @endforeach
                        </select>
                        @error('hotel_id')
                            <p class="text-red-500 text-sm mt-1">{{ $message }}</p>
                        @enderror
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-primary-700 mb-2">Number of Guests *</label>
                        <input type="number" name="number_of_guests" min="1" required
                            class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            value="{{ old('number_of_guests', 1) }}">
                        @error('number_of_guests')
                            <p class="text-red-500 text-sm mt-1">{{ $message }}</p>
                        @enderror
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-primary-700 mb-2">Number of Rooms *</label>
                        <input type="number" name="number_of_rooms" min="1" required
                            class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            value="{{ old('number_of_rooms', 1) }}">
                        @error('number_of_rooms')
                            <p class="text-red-500 text-sm mt-1">{{ $message }}</p>
                        @enderror
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-primary-700 mb-2">Check-in Date *</label>
                        <input type="date" name="check_in" required
                            class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            min="{{ date('Y-m-d') }}"
                            value="{{ old('check_in') }}">
                        @error('check_in')
                            <p class="text-red-500 text-sm mt-1">{{ $message }}</p>
                        @enderror
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-primary-700 mb-2">Check-out Date *</label>
                        <input type="date" name="check_out" required
                            class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            value="{{ old('check_out') }}">
                        @error('check_out')
                            <p class="text-red-500 text-sm mt-1">{{ $message }}</p>
                        @enderror
                    </div>
                </div>

                <div class="mb-4">
                    <label class="block text-sm font-semibold text-primary-700 mb-2">Special Requests</label>
                    <textarea name="special_requests" rows="3"
                        class="w-full border border-primary-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">{{ old('special_requests') }}</textarea>
                </div>

                <!-- Total Amount Display -->
                <div class="bg-primary-50 p-4 rounded-lg">
                    <div class="flex justify-between items-center">
                        <span class="text-lg font-semibold text-primary-800">Total Amount:</span>
                        <span id="total_amount_display" class="text-2xl font-bold text-green-600">
                            ${{ number_format(old('total_amount', 0), 2) }}
                        </span>
                    </div>
                </div>
            </div>

            <!-- Error Messages -->
            @if($errors->any())
                <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    <strong class="font-bold">Please fix the following errors:</strong>
                    <ul class="list-disc list-inside mt-2">
                        @foreach($errors->all() as $error)
                            <li>{{ $error }}</li>
                        @endforeach
                    </ul>
                </div>
            @endif

            <div class="flex justify-end space-x-4">
                <a href="{{ route('admin.bookings.index') }}" 
                   class="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200">
                    Cancel
                </a>
                <button type="submit"
                    class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200">
                    Create Booking
                </button>
            </div>
        </form>
    </div>
</div>

<script>
    // Initialize the form based on customer type
    document.addEventListener('DOMContentLoaded', function() {
        const customerType = document.getElementById('customer_type_field').value;
        const isNewCustomer = customerType === 'new';
        
        // Set radio button
        document.getElementById(`${customerType}_customer_radio`).checked = true;
        
        // Show/hide sections
        document.getElementById('existing_customer_section').classList.toggle('hidden', isNewCustomer);
        document.getElementById('new_customer_section').classList.toggle('hidden', !isNewCustomer);
        
        // Calculate initial amount if values exist
        calculateTotalAmount();
    });

    // Update hidden field based on radio selection
    document.querySelectorAll('input[name="customer_type_radio"]').forEach(radio => {
        radio.addEventListener('change', function () {
            document.getElementById('customer_type_field').value = this.value;
            const isNewCustomer = this.value === 'new';
            
            // Show/hide sections
            document.getElementById('existing_customer_section').classList.toggle('hidden', isNewCustomer);
            document.getElementById('new_customer_section').classList.toggle('hidden', !isNewCustomer);
            
            // Toggle required attribute
            const existingSelect = document.querySelector('select[name="existing_customer_id"]');
            const newInputs = document.querySelectorAll('#new_customer_section input[required], #new_customer_section select[required]');
            
            if (isNewCustomer) {
                existingSelect.removeAttribute('required');
                newInputs.forEach(input => input.setAttribute('required', 'required'));
            } else {
                if (existingSelect) {
                    existingSelect.setAttribute('required', 'required');
                }
                newInputs.forEach(input => input.removeAttribute('required'));
            }
        });
    });

    // Calculate total amount
    function calculateTotalAmount() {
        const hotelSelect = document.querySelector('select[name="hotel_id"]');
        const checkIn = document.querySelector('input[name="check_in"]').value;
        const checkOut = document.querySelector('input[name="check_out"]').value;
        const rooms = document.querySelector('input[name="number_of_rooms"]').value;

        if (hotelSelect && hotelSelect.value && checkIn && checkOut && rooms) {
            const hotelPrice = parseFloat(hotelSelect.selectedOptions[0].getAttribute('data-price'));
            const checkInDate = new Date(checkIn);
            const checkOutDate = new Date(checkOut);
            const nights = (checkOutDate - checkInDate) / (1000 * 60 * 60 * 24);
            const totalAmount = hotelPrice * parseInt(rooms) * nights;

            document.getElementById('total_amount_display').textContent = '$' + totalAmount.toFixed(2);
        } else {
            document.getElementById('total_amount_display').textContent = '$0.00';
        }
    }

    // Add event listeners for calculation
    document.addEventListener('DOMContentLoaded', function() {
        const hotelSelect = document.querySelector('select[name="hotel_id"]');
        const checkIn = document.querySelector('input[name="check_in"]');
        const checkOut = document.querySelector('input[name="check_out"]');
        const rooms = document.querySelector('input[name="number_of_rooms"]');
        
        if (hotelSelect) hotelSelect.addEventListener('change', calculateTotalAmount);
        if (checkIn) checkIn.addEventListener('change', calculateTotalAmount);
        if (checkOut) checkOut.addEventListener('change', calculateTotalAmount);
        if (rooms) rooms.addEventListener('input', calculateTotalAmount);
    });
</script>
@endsection