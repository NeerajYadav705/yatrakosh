@extends('admin.layout.master')

@section('title', 'Add New Vehicle')

@section('content')
<div class="space-y-6">
    <!-- Header -->
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        <h1 class="text-2xl font-bold text-primary-900 mb-2">Add New Vehicle</h1>
        <p class="text-primary-600">Add a new vehicle to your rental fleet</p>
    </div>

    <form action="{{ route('admin.vehicles.store') }}" method="POST" enctype="multipart/form-data" class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        @csrf
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Basic Information -->
            <div class="space-y-4">
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Basic Information</h3>
                
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Vehicle Name *</label>
                    <input type="text" name="name" value="{{ old('name') }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Brand *</label>
                        <input type="text" name="brand" value="{{ old('brand') }}" 
                               class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Model *</label>
                        <input type="text" name="model" value="{{ old('model') }}" 
                               class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Vehicle Type *</label>
                        <select name="vehicle_type" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                            <option value="hatchback">Hatchback</option>
                            <option value="sedan">Sedan</option>
                            <option value="suv">SUV</option>
                            <option value="luxury">Luxury</option>
                            <option value="electric">Electric</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Year *</label>
                        <input type="number" name="year" value="{{ old('year', date('Y')) }}" min="2010" max="{{ date('Y') }}"
                               class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    </div>
                </div>
            </div>

            <!-- Pricing -->
            <div class="space-y-4">
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Pricing & Status</h3>
                
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Price Per Day (₹) *</label>
                    <input type="number" name="price_per_day" step="0.01" value="{{ old('price_per_day') }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Price Per Hour (₹)</label>
                    <input type="number" name="price_per_hour" step="0.01" value="{{ old('price_per_hour') }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Status</label>
                    <select name="status" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="available">Available</option>
                        <option value="booked">Booked</option>
                        <option value="maintenance">Maintenance</option>
                    </select>
                </div>
            </div>

            <!-- Specifications -->
            <div class="space-y-4">
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Specifications</h3>
                
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Fuel Type *</label>
                        <select name="fuel_type" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                            <option value="petrol">Petrol</option>
                            <option value="diesel">Diesel</option>
                            <option value="electric">Electric</option>
                            <option value="cng">CNG</option>
                            <option value="hybrid">Hybrid</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Seating Capacity *</label>
                        <select name="seating_capacity" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                            <option value="4">4 Seater</option>
                            <option value="5">5 Seater</option>
                            <option value="6">6 Seater</option>
                            <option value="7">7 Seater</option>
                        </select>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Transmission *</label>
                        <select name="transmission" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                            <option value="automatic">Automatic</option>
                            <option value="manual">Manual</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Mileage (km/l)</label>
                        <input type="number" name="mileage" value="{{ old('mileage') }}" 
                               class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Color *</label>
                        <input type="text" name="color" value="{{ old('color') }}" 
                               class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Luggage Capacity</label>
                        <select name="bags_capacity" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="2">2 Bags</option>
                            <option value="3">3 Bags</option>
                            <option value="4">4 Bags</option>
                        </select>
                    </div>
                </div>
            </div>

            <!-- Features & Images -->
            <div class="space-y-4">
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Features & Media</h3>
                
                <!-- Features Checkboxes -->
                <div class="grid grid-cols-2 gap-3">
                    <label class="flex items-center">
                        <input type="checkbox" name="ac" value="1" checked class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Air Conditioning</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="music_system" value="1" checked class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Music System</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="bluetooth" value="1" class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Bluetooth</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="airbags" value="1" class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Airbags</span>
                    </label>
                </div>

                <!-- Image Upload -->
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Main Image</label>
                    <input type="file" name="image" accept="image/*" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Gallery Images</label>
                    <input type="file" name="gallery_images[]" multiple accept="image/*" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                </div>
            </div>

            <!-- Description -->
            <div class="lg:col-span-2 space-y-4">
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Description & Location</h3>
                
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Description *</label>
                    <textarea name="description" rows="4" 
                              class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>{{ old('description') }}</textarea>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Location *</label>
                    <input type="text" name="location" value="{{ old('location') }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Features (comma separated)</label>
                    <input type="text" name="features" value="{{ old('features') }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                           placeholder="GPS, Sunroof, Leather Seats, etc.">
                </div>
            </div>
        </div>

        <!-- Submit Buttons -->
        <div class="flex justify-end space-x-4 mt-8 pt-6 border-t border-primary-200">
            <a href="{{ route('admin.vehicles.index') }}" 
               class="bg-primary-200 text-primary-700 px-6 py-2 rounded-lg hover:bg-primary-300 transition-colors duration-200">
                Cancel
            </a>
            <button type="submit" 
                    class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2">
                <i class="fas fa-plus"></i>
                <span>Add Vehicle</span>
            </button>
        </div>
    </form>
</div>
@endsection