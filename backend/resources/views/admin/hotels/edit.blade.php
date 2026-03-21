{{-- resources/views/admin/hotels/edit.blade.php --}}
@extends('admin.layout.master')

@section('title', 'Edit Hotel')

@push('styles')
<style>
    .note-editor {
        border-radius: 0.5rem;
        border-color: #e2e8f0;
    }
    .note-editor.note-frame {
        border-color: #e2e8f0;
    }
    .note-editor .note-toolbar {
        background-color: #f8fafc;
        border-bottom-color: #e2e8f0;
        border-radius: 0.5rem 0.5rem 0 0;
    }
    .note-editor .note-editable {
        min-height: 300px;
        background-color: white;
    }
</style>
@endpush

@section('content')
<div class="space-y-6">
    <!-- Header -->
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        <h1 class="text-2xl font-bold text-primary-900 mb-2">Edit Hotel</h1>
        <p class="text-primary-600">Update hotel information and details</p>
    </div>

    <form action="{{ route('admin.hotels.update', $hotel->id) }}" method="POST" enctype="multipart/form-data" class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        @csrf
        @method('PUT')
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Basic Information -->
            <div class="space-y-4">
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Basic Information</h3>
                
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Hotel Name *</label>
                    <input type="text" name="name" value="{{ old('name', $hotel->name) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    @error('name')
                        <p class="text-red-500 text-xs mt-1">{{ $message }}</p>
                    @enderror
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Location *</label>
                    <input type="text" name="location" value="{{ old('location', $hotel->location) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    @error('location')
                        <p class="text-red-500 text-xs mt-1">{{ $message }}</p>
                    @enderror
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Star Rating</label>
                    <select name="star_rating" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        @for($i = 1; $i <= 5; $i++)
                            <option value="{{ $i }}" {{ old('star_rating', $hotel->star_rating) == $i ? 'selected' : '' }}>
                                {{ $i }} Star {{ $i > 1 ? 'Stars' : 'Star' }}
                            </option>
                        @endfor
                    </select>
                </div>
            </div>

            <!-- Pricing & Status -->
            <div class="space-y-4">
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Pricing & Status</h3>
                
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Price Per Night (₹) *</label>
                    <input type="number" name="price" step="0.01" value="{{ old('price', $hotel->price) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    @error('price')
                        <p class="text-red-500 text-xs mt-1">{{ $message }}</p>
                    @enderror
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Status</label>
                    <select name="status" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="active" {{ old('status', $hotel->status) == 'active' ? 'selected' : '' }}>Active</option>
                        <option value="inactive" {{ old('status', $hotel->status) == 'inactive' ? 'selected' : '' }}>Inactive</option>
                    </select>
                </div>
            </div>

            <!-- Hotel Amenities -->
            <div class="space-y-4">
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Amenities</h3>
                
                <div class="grid grid-cols-2 gap-3">
                    <label class="flex items-center">
                        <input type="checkbox" name="wifi" value="1" {{ $hotel->wifi ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Free WiFi</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="parking" value="1" {{ $hotel->parking ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Free Parking</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="restaurant" value="1" {{ $hotel->restaurant ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Restaurant</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="swimming_pool" value="1" {{ $hotel->swimming_pool ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Swimming Pool</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="gym" value="1" {{ $hotel->gym ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Gym/Fitness Center</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="spa" value="1" {{ $hotel->spa ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Spa & Wellness</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="room_service" value="1" {{ $hotel->room_service ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Room Service</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" name="airport_shuttle" value="1" {{ $hotel->airport_shuttle ? 'checked' : '' }} class="rounded border-primary-300 text-blue-600 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-primary-700">Airport Shuttle</span>
                    </label>
                </div>
            </div>

            <!-- Media -->
            <div class="space-y-4">
                <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Media</h3>
                
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Main Image</label>
                    <input type="file" name="image" accept="image/*" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    @if($hotel->image_url)
                        <div class="mt-2">
                            <p class="text-sm text-primary-600 mb-1">Current Image:</p>
                            <img src="{{ asset($hotel->image_url) }}" alt="{{ $hotel->name }}" class="h-24 w-24 object-cover rounded-lg">
                        </div>
                    @endif
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Gallery Images</label>
                    <input type="file" name="gallery_images[]" multiple accept="image/*" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    @if($hotel->gallery_images && count($hotel->gallery_images) > 0)
                        <div class="mt-2">
                            <p class="text-sm text-primary-600 mb-1">Current Gallery Images:</p>
                            <div class="flex flex-wrap gap-2">
                                @foreach($hotel->gallery_images as $image)
                                    <img src="{{ asset($image) }}" class="h-20 w-20 object-cover rounded-lg">
                                @endforeach
                            </div>
                        </div>
                    @endif
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">PDF Brochure</label>
                    <input type="file" name="pdf" accept=".pdf" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    @if($hotel->pdf_url)
                        <div class="mt-2">
                            <p class="text-sm text-primary-600 mb-1">Current PDF:</p>
                            <a href="{{ asset($hotel->pdf_url) }}" target="_blank" class="text-blue-600 hover:text-blue-800 text-sm flex items-center">
                                <i class="fas fa-file-pdf mr-2"></i>
                                View Current Brochure
                            </a>
                        </div>
                    @endif
                </div>
            </div>
        </div>

        <!-- Description with Summernote -->
        <div class="mt-6 space-y-4">
            <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Description *</h3>
            
            <div>
                <textarea id="summernote" name="description" class="hidden">{{ old('description', $hotel->description) }}</textarea>
                @error('description')
                    <p class="text-red-500 text-xs mt-1">{{ $message }}</p>
                @enderror
            </div>
        </div>

        <!-- Additional Information -->
        <div class="mt-6 space-y-4">
            <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Additional Information</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Check-in Time</label>
                    <input type="text" name="check_in_time" value="{{ old('check_in_time', $hotel->check_in_time) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                </div>
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Check-out Time</label>
                    <input type="text" name="check_out_time" value="{{ old('check_out_time', $hotel->check_out_time) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                </div>
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Cancellation Policy</label>
                    <input type="text" name="cancellation_policy" value="{{ old('cancellation_policy', $hotel->cancellation_policy) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                </div>
            </div>
        </div>

        <!-- Submit Buttons -->
        <div class="flex justify-end space-x-4 mt-8 pt-6 border-t border-primary-200">
            <a href="{{ route('admin.hotels.index') }}" 
               class="bg-primary-200 text-primary-700 px-6 py-2 rounded-lg hover:bg-primary-300 transition-colors duration-200">
                Cancel
            </a>
            <button type="submit" 
                    class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2">
                <i class="fas fa-save"></i>
                <span>Update Hotel</span>
            </button>
        </div>
    </form>
</div>
@endsection

@push('scripts')
<script>
    $(document).ready(function() {
        $('#summernote').summernote({
            height: 300,
            placeholder: 'Write a detailed description of the hotel...',
            toolbar: [
                ['style', ['style']],
                ['font', ['bold', 'underline', 'clear']],
                ['fontname', ['fontname']],
                ['color', ['color']],
                ['para', ['ul', 'ol', 'paragraph']],
                ['table', ['table']],
                ['insert', ['link', 'picture', 'video']],
                ['view', ['fullscreen', 'codeview', 'help']],
            ],
            callbacks: {
                onImageUpload: function(files) {
                    for(let i = 0; i < files.length; i++) {
                        uploadImage(files[i]);
                    }
                }
            }
        });
        
        function uploadImage(file) {
            let formData = new FormData();
            formData.append('image', file);
            formData.append('_token', '{{ csrf_token() }}');
            
            $.ajax({
                url: '{{ route("admin.upload.image") }}',
                method: 'POST',
                data: formData,
                contentType: false,
                processData: false,
                success: function(response) {
                    if(response.success) {
                        $('#summernote').summernote('insertImage', response.url);
                    } else {
                        alert('Failed to upload image');
                    }
                },
                error: function() {
                    alert('Error uploading image');
                }
            });
        }
    });
</script>
@endpush