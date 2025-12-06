@extends('admin.layout.master')

@section('title', 'Edit Vehicle')

@section('content')
<div class="space-y-6">
    <!-- Header -->
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        <h1 class="text-2xl font-bold text-primary-900 mb-2">Edit Vehicle</h1>
        <p class="text-primary-600">Update vehicle information</p>
    </div>

    <form action="{{ route('admin.vehicles.update', $vehicle->id) }}" method="POST" enctype="multipart/form-data" class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        @csrf
        @method('PUT')
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Basic Information -->
            <div class="space-y-4">
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Basic Information</h3>
                
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Vehicle Name *</label>
                    <input type="text" name="name" value="{{ old('name', $vehicle->name) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Brand *</label>
                        <input type="text" name="brand" value="{{ old('brand', $vehicle->brand) }}" 
                               class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Model *</label>
                        <input type="text" name="model" value="{{ old('model', $vehicle->model) }}" 
                               class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Vehicle Type *</label>
                        <select name="vehicle_type" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                            <option value="hatchback" {{ old('vehicle_type', $vehicle->vehicle_type) == 'hatchback' ? 'selected' : '' }}>Hatchback</option>
                            <option value="sedan" {{ old('vehicle_type', $vehicle->vehicle_type) == 'sedan' ? 'selected' : '' }}>Sedan</option>
                            <option value="suv" {{ old('vehicle_type', $vehicle->vehicle_type) == 'suv' ? 'selected' : '' }}>SUV</option>
                            <option value="luxury" {{ old('vehicle_type', $vehicle->vehicle_type) == 'luxury' ? 'selected' : '' }}>Luxury</option>
                            <option value="electric" {{ old('vehicle_type', $vehicle->vehicle_type) == 'electric' ? 'selected' : '' }}>Electric</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Year *</label>
                        <input type="number" name="year" value="{{ old('year', $vehicle->year) }}" min="2010" max="{{ date('Y') }}"
                               class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    </div>
                </div>
            </div>

            <!-- Pricing -->
            <div class="space-y-4">
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Pricing & Status</h3>
                
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Price Per Day (₹) *</label>
                    <input type="number" name="price_per_day" step="0.01" value="{{ old('price_per_day', $vehicle->price_per_day) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Price Per Hour (₹)</label>
                    <input type="number" name="price_per_hour" step="0.01" value="{{ old('price_per_hour', $vehicle->price_per_hour) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Status</label>
                    <select name="status" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="available" {{ old('status', $vehicle->status) == 'available' ? 'selected' : '' }}>Available</option>
                        <option value="booked" {{ old('status', $vehicle->status) == 'booked' ? 'selected' : '' }}>Booked</option>
                        <option value="maintenance" {{ old('status', $vehicle->status) == 'maintenance' ? 'selected' : '' }}>Maintenance</option>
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
                            <option value="petrol" {{ old('fuel_type', $vehicle->fuel_type) == 'petrol' ? 'selected' : '' }}>Petrol</option>
                            <option value="diesel" {{ old('fuel_type', $vehicle->fuel_type) == 'diesel' ? 'selected' : '' }}>Diesel</option>
                            <option value="electric" {{ old('fuel_type', $vehicle->fuel_type) == 'electric' ? 'selected' : '' }}>Electric</option>
                            <option value="cng" {{ old('fuel_type', $vehicle->fuel_type) == 'cng' ? 'selected' : '' }}>CNG</option>
                            <option value="hybrid" {{ old('fuel_type', $vehicle->fuel_type) == 'hybrid' ? 'selected' : '' }}>Hybrid</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Seating Capacity *</label>
                        <select name="seating_capacity" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                            <option value="4" {{ old('seating_capacity', $vehicle->seating_capacity) == 4 ? 'selected' : '' }}>4 Seater</option>
                            <option value="5" {{ old('seating_capacity', $vehicle->seating_capacity) == 5 ? 'selected' : '' }}>5 Seater</option>
                            <option value="6" {{ old('seating_capacity', $vehicle->seating_capacity) == 6 ? 'selected' : '' }}>6 Seater</option>
                            <option value="7" {{ old('seating_capacity', $vehicle->seating_capacity) == 7 ? 'selected' : '' }}>7 Seater</option>
                        </select>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Transmission *</label>
                        <select name="transmission" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                            <option value="automatic" {{ old('transmission', $vehicle->transmission) == 'automatic' ? 'selected' : '' }}>Automatic</option>
                            <option value="manual" {{ old('transmission', $vehicle->transmission) == 'manual' ? 'selected' : '' }}>Manual</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Mileage (km/l)</label>
                        <input type="number" name="mileage" value="{{ old('mileage', $vehicle->mileage) }}" 
                               class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Color *</label>
                        <input type="text" name="color" value="{{ old('color', $vehicle->color) }}" 
                               class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Luggage Capacity</label>
                        <select name="bags_capacity" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="2" {{ old('bags_capacity', $vehicle->bags_capacity) == 2 ? 'selected' : '' }}>2 Bags</option>
                            <option value="3" {{ old('bags_capacity', $vehicle->bags_capacity) == 3 ? 'selected' : '' }}>3 Bags</option>
                            <option value="4" {{ old('bags_capacity', $vehicle->bags_capacity) == 4 ? 'selected' : '' }}>4 Bags</option>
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
                        <input type="checkbox" name="ac" value="1" {{ old('ac', $vehicle->ac) ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Air Conditioning</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="music_system" value="1" {{ old('music_system', $vehicle->music_system) ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Music System</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="bluetooth" value="1" {{ old('bluetooth', $vehicle->bluetooth) ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Bluetooth</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="airbags" value="1" {{ old('airbags', $vehicle->airbags) ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Airbags</span>
                    </label>
                </div>

                <!-- Current Images -->
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Current Main Image</label>
                        @if($vehicle->image_url)
                            <img src="{{ asset('storage/' . $vehicle->image_url) }}" alt="{{ $vehicle->name }}" class="h-32 w-full object-cover rounded-lg">
                        @else
                            <div class="h-32 w-full bg-primary-100 rounded-lg flex items-center justify-center">
                                <i class="fas fa-car text-primary-400 text-2xl"></i>
                            </div>
                        @endif
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Gallery Images</label>
                        @if($vehicle->gallery_images && count($vehicle->gallery_images) > 0)
                            <div class="grid grid-cols-2 gap-2">
                                @foreach($vehicle->gallery_images as $image)
                                    <img src="{{ asset('storage/' . $image) }}" alt="Gallery image" class="h-16 w-full object-cover rounded">
                                @endforeach
                            </div>
                        @else
                            <div class="h-16 w-full bg-primary-100 rounded flex items-center justify-center">
                                <i class="fas fa-images text-primary-400"></i>
                            </div>
                        @endif
                    </div>
                </div>

                <!-- Image Upload -->
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Update Main Image</label>
                    <input type="file" name="image" accept="image/*" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Update Gallery Images</label>
                    <input type="file" name="gallery_images[]" multiple accept="image/*" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <p class="text-xs text-primary-500 mt-1">Select new images to replace current gallery</p>
                </div>
            </div>

            <!-- Description -->
            <div class="lg:col-span-2 space-y-4">
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Description & Location</h3>
                
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Description *</label>
                    <textarea name="description" rows="4" 
                              class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>{{ old('description', $vehicle->description) }}</textarea>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Location *</label>
                    <input type="text" name="location" value="{{ old('location', $vehicle->location) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Features (comma separated)</label>
                    <input type="text" name="features" value="{{ old('features', $vehicle->features) }}" 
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
                <i class="fas fa-save"></i>
                <span>Update Vehicle</span>
            </button>
        </div>
    </form>
</div>
@endsection