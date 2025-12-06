@extends('admin.layout.master')

@section('title', 'Edit Package')

@section('content')
<div class="space-y-6">
    <!-- Header -->
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        <h1 class="text-2xl font-bold text-primary-900 mb-2">Edit Package</h1>
        <p class="text-primary-600">Update package information and itinerary</p>
    </div>

    <form action="{{ route('admin.packages.update', $package->id) }}" method="POST" enctype="multipart/form-data" class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        @csrf
        @method('PUT')
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Basic Information -->
            <div class="space-y-4">
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Basic Information</h3>
                
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Package Name *</label>
                    <input type="text" name="name" value="{{ old('name', $package->name) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Destination *</label>
                    <input type="text" name="destination" value="{{ old('destination', $package->destination) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Duration (Days) *</label>
                        <input type="number" name="duration_days" value="{{ old('duration_days', $package->duration_days) }}" min="1"
                               class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Duration (Nights) *</label>
                        <input type="number" name="duration_nights" value="{{ old('duration_nights', $package->duration_nights) }}" min="0"
                               class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    </div>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Package Type *</label>
                    <select name="package_type" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                        <option value="family" {{ old('package_type', $package->package_type) == 'family' ? 'selected' : '' }}>Family</option>
                        <option value="honeymoon" {{ old('package_type', $package->package_type) == 'honeymoon' ? 'selected' : '' }}>Honeymoon</option>
                        <option value="adventure" {{ old('package_type', $package->package_type) == 'adventure' ? 'selected' : '' }}>Adventure</option>
                        <option value="luxury" {{ old('package_type', $package->package_type) == 'luxury' ? 'selected' : '' }}>Luxury</option>
                        <option value="budget" {{ old('package_type', $package->package_type) == 'budget' ? 'selected' : '' }}>Budget</option>
                        <option value="group" {{ old('package_type', $package->package_type) == 'group' ? 'selected' : '' }}>Group</option>
                    </select>
                </div>
            </div>

            <!-- Pricing & Capacity -->
            <div class="space-y-4">
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Pricing & Capacity</h3>
                
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Price (₹) *</label>
                    <input type="number" name="price" step="0.01" value="{{ old('price', $package->price) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Discount Price (₹)</label>
                    <input type="number" name="discount_price" step="0.01" value="{{ old('discount_price', $package->discount_price) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Max People *</label>
                    <select name="max_people" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                        <option value="2" {{ old('max_people', $package->max_people) == 2 ? 'selected' : '' }}>2 People</option>
                        <option value="4" {{ old('max_people', $package->max_people) == 4 ? 'selected' : '' }}>4 People</option>
                        <option value="6" {{ old('max_people', $package->max_people) == 6 ? 'selected' : '' }}>6 People</option>
                        <option value="8" {{ old('max_people', $package->max_people) == 8 ? 'selected' : '' }}>8 People</option>
                        <option value="10" {{ old('max_people', $package->max_people) == 10 ? 'selected' : '' }}>10 People</option>
                    </select>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Status</label>
                    <select name="status" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="active" {{ old('status', $package->status) == 'active' ? 'selected' : '' }}>Active</option>
                        <option value="inactive" {{ old('status', $package->status) == 'inactive' ? 'selected' : '' }}>Inactive</option>
                    </select>
                </div>
            </div>

            <!-- Inclusions & Exclusions -->
            <div class="space-y-4">
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Inclusions & Exclusions</h3>
                
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Inclusions</label>
                    <textarea name="inclusions" rows="3" 
                              class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="Hotel accommodation, Meals, Transportation, etc.">{{ old('inclusions', $package->inclusions) }}</textarea>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Exclusions</label>
                    <textarea name="exclusions" rows="3" 
                              class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="Airfare, Personal expenses, Insurance, etc.">{{ old('exclusions', $package->exclusions) }}</textarea>
                </div>
            </div>

            <!-- Features & Media -->
            <div class="space-y-4">
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Features & Media</h3>
                
                <!-- Features Checkboxes -->
                <div class="grid grid-cols-2 gap-3">
                    <label class="flex items-center">
                        <input type="checkbox" name="featured" value="1" {{ old('featured', $package->featured) ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Featured Package</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="hotel_included" value="1" {{ old('hotel_included', $package->hotel_included) ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Hotel Included</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="meals_included" value="1" {{ old('meals_included', $package->meals_included) ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Meals Included</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="transport_included" value="1" {{ old('transport_included', $package->transport_included) ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Transport Included</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="guide_included" value="1" {{ old('guide_included', $package->guide_included) ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Guide Included</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="activities_included" value="1" {{ old('activities_included', $package->activities_included) ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Activities Included</span>
                    </label>
                </div>

                <!-- Current Images -->
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Current Main Image</label>
                        @if($package->image_url)
                            <img src="{{ asset('storage/' . $package->image_url) }}" alt="{{ $package->name }}" class="h-32 w-full object-cover rounded-lg">
                        @else
                            <div class="h-32 w-full bg-primary-100 rounded-lg flex items-center justify-center">
                                <i class="fas fa-suitcase text-primary-400 text-2xl"></i>
                            </div>
                        @endif
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Current PDF</label>
                        @if($package->pdf_url)
                            <div class="h-32 w-full bg-primary-100 rounded-lg flex items-center justify-center flex-col">
                                <i class="fas fa-file-pdf text-red-500 text-2xl mb-2"></i>
                                <a href="{{ asset('storage/' . $package->pdf_url) }}" target="_blank" class="text-blue-600 hover:text-blue-800 text-sm">
                                    View Current PDF
                                </a>
                            </div>
                        @else
                            <div class="h-32 w-full bg-primary-100 rounded-lg flex items-center justify-center">
                                <i class="fas fa-file-pdf text-primary-400 text-2xl"></i>
                            </div>
                        @endif
                    </div>
                </div>

                <!-- Gallery Images -->
                @if($package->gallery_images && count($package->gallery_images) > 0)
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Current Gallery Images</label>
                    <div class="grid grid-cols-4 gap-2">
                        @foreach($package->gallery_images as $image)
                            <img src="{{ asset('storage/' . $image) }}" alt="Gallery image" class="h-20 w-full object-cover rounded">
                        @endforeach
                    </div>
                </div>
                @endif

                <!-- Image Upload -->
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Update Main Image</label>
                    <input type="file" name="image" accept="image/*" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Update PDF Brochure</label>
                    <input type="file" name="pdf" accept=".pdf" 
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
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Description</h3>
                
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Package Description *</label>
                    <textarea name="description" rows="4" 
                              class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>{{ old('description', $package->description) }}</textarea>
                </div>
            </div>

            <!-- Itinerary -->
            <div class="lg:col-span-2 space-y-4">
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Daily Itinerary</h3>
                <div id="itinerary-container" class="space-y-4">
                    @if($package->itinerary && count($package->itinerary) > 0)
                        @foreach($package->itinerary as $index => $day)
                        <div class="bg-primary-50 p-4 rounded-lg border border-primary-200 itinerary-day">
                            <div class="flex justify-between items-center mb-3">
                                <h4 class="font-semibold text-primary-900">Day {{ $day['day'] }}</h4>
                                <button type="button" class="text-red-600 hover:text-red-800 remove-day">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-primary-700 mb-2">Title *</label>
                                    <input type="text" name="itinerary[{{ $day['day'] }}][title]" value="{{ $day['title'] }}"
                                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-primary-700 mb-2">Meals</label>
                                    <input type="text" name="itinerary[{{ $day['day'] }}][meals]" value="{{ $day['meals'] ?? '' }}"
                                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                           placeholder="Breakfast, Lunch, Dinner">
                                </div>
                            </div>
                            <div class="mt-3">
                                <label class="block text-sm font-medium text-primary-700 mb-2">Description *</label>
                                <textarea name="itinerary[{{ $day['day'] }}][description]" rows="3" 
                                          class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>{{ $day['description'] }}</textarea>
                            </div>
                            <div class="mt-3">
                                <label class="block text-sm font-medium text-primary-700 mb-2">Accommodation</label>
                                <input type="text" name="itinerary[{{ $day['day'] }}][accommodation]" value="{{ $day['accommodation'] ?? '' }}"
                                       class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                       placeholder="Hotel name or type">
                            </div>
                            <input type="hidden" name="itinerary[{{ $day['day'] }}][day]" value="{{ $day['day'] }}">
                        </div>
                        @endforeach
                    @else
                        <!-- Default empty itinerary -->
                        <div class="bg-primary-50 p-4 rounded-lg border border-primary-200 itinerary-day">
                            <div class="flex justify-between items-center mb-3">
                                <h4 class="font-semibold text-primary-900">Day 1</h4>
                                <button type="button" class="text-red-600 hover:text-red-800 remove-day">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-primary-700 mb-2">Title *</label>
                                    <input type="text" name="itinerary[1][title]" value="{{ old('itinerary.1.title', '') }}"
                                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-primary-700 mb-2">Meals</label>
                                    <input type="text" name="itinerary[1][meals]" value="{{ old('itinerary.1.meals', '') }}"
                                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                           placeholder="Breakfast, Lunch, Dinner">
                                </div>
                            </div>
                            <div class="mt-3">
                                <label class="block text-sm font-medium text-primary-700 mb-2">Description *</label>
                                <textarea name="itinerary[1][description]" rows="3" 
                                          class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>{{ old('itinerary.1.description', '') }}</textarea>
                            </div>
                            <div class="mt-3">
                                <label class="block text-sm font-medium text-primary-700 mb-2">Accommodation</label>
                                <input type="text" name="itinerary[1][accommodation]" value="{{ old('itinerary.1.accommodation', '') }}"
                                       class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                       placeholder="Hotel name or type">
                            </div>
                            <input type="hidden" name="itinerary[1][day]" value="1">
                        </div>
                    @endif
                </div>
                <button type="button" id="add-day" class="bg-primary-200 text-primary-700 px-4 py-2 rounded-lg hover:bg-primary-300 transition-colors duration-200 flex items-center space-x-2">
                    <i class="fas fa-plus"></i>
                    <span>Add Day</span>
                </button>
            </div>
        </div>

        <!-- Submit Buttons -->
        <div class="flex justify-end space-x-4 mt-8 pt-6 border-t border-primary-200">
            <a href="{{ route('admin.packages.index') }}" 
               class="bg-primary-200 text-primary-700 px-6 py-2 rounded-lg hover:bg-primary-300 transition-colors duration-200">
                Cancel
            </a>
            <button type="submit" 
                    class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2">
                <i class="fas fa-save"></i>
                <span>Update Package</span>
            </button>
        </div>
    </form>
</div>

<script>
    document.addEventListener('DOMContentLoaded', function() {
        const itineraryContainer = document.getElementById('itinerary-container');
        const addDayButton = document.getElementById('add-day');
        
        // Calculate initial day count based on existing itinerary
        let dayCount = itineraryContainer.querySelectorAll('.itinerary-day').length;
        if (dayCount === 0) dayCount = 1;

        function addItineraryDay() {
            dayCount++;
            const dayDiv = document.createElement('div');
            dayDiv.className = 'bg-primary-50 p-4 rounded-lg border border-primary-200 itinerary-day';
            dayDiv.innerHTML = `
                <div class="flex justify-between items-center mb-3">
                    <h4 class="font-semibold text-primary-900">Day ${dayCount}</h4>
                    <button type="button" class="text-red-600 hover:text-red-800 remove-day">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Title *</label>
                        <input type="text" name="itinerary[${dayCount}][title]" 
                               class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-primary-700 mb-2">Meals</label>
                        <input type="text" name="itinerary[${dayCount}][meals]" 
                               class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                               placeholder="Breakfast, Lunch, Dinner">
                    </div>
                </div>
                <div class="mt-3">
                    <label class="block text-sm font-medium text-primary-700 mb-2">Description *</label>
                    <textarea name="itinerary[${dayCount}][description]" rows="3" 
                              class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required></textarea>
                </div>
                <div class="mt-3">
                    <label class="block text-sm font-medium text-primary-700 mb-2">Accommodation</label>
                    <input type="text" name="itinerary[${dayCount}][accommodation]" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                           placeholder="Hotel name or type">
                </div>
                <input type="hidden" name="itinerary[${dayCount}][day]" value="${dayCount}">
            `;
            itineraryContainer.appendChild(dayDiv);

            // Add remove event listener
            dayDiv.querySelector('.remove-day').addEventListener('click', function() {
                dayDiv.remove();
                updateDayNumbers();
            });
        }

        function updateDayNumbers() {
            const days = itineraryContainer.querySelectorAll('.itinerary-day');
            dayCount = 0;
            days.forEach((day, index) => {
                dayCount++;
                day.querySelector('h4').textContent = `Day ${dayCount}`;
                const inputs = day.querySelectorAll('input, textarea');
                inputs.forEach(input => {
                    const name = input.getAttribute('name');
                    if (name) {
                        input.setAttribute('name', name.replace(/\[\d+\]/, `[${dayCount}]`));
                    }
                });
                day.querySelector('input[type="hidden"]').value = dayCount;
            });
        }

        // Add remove event listeners to existing days
        document.querySelectorAll('.remove-day').forEach(button => {
            button.addEventListener('click', function() {
                this.closest('.itinerary-day').remove();
                updateDayNumbers();
            });
        });

        addDayButton.addEventListener('click', addItineraryDay);
    });
</script>
@endsection