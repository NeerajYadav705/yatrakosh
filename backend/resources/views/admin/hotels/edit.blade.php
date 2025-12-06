@extends('admin.layout')

@section('title', 'Edit Hotel')

@section('content')
<div class="bg-white shadow rounded-lg max-w-4xl mx-auto">
    <div class="px-4 py-5 sm:px-6">
        <h3 class="text-lg leading-6 font-medium text-gray-900">Edit Hotel</h3>
    </div>
    
    <div class="border-t border-gray-200">
        <form action="{{ route('admin.hotels.update', $hotel->id) }}" method="POST" enctype="multipart/form-data" class="px-6 py-4">
            @csrf
            @method('PUT')
            
            <div class="grid grid-cols-1 gap-6 mt-4">
                <div>
                    <label class="block text-gray-700" for="name">Hotel Name</label>
                    <input id="name" name="name" type="text" value="{{ old('name', $hotel->name) }}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50" required>
                    @error('name')
                        <p class="text-red-500 text-xs mt-1">{{ $message }}</p>
                    @enderror
                </div>

                <div>
                    <label class="block text-gray-700" for="location">Location</label>
                    <input id="location" name="location" type="text" value="{{ old('location', $hotel->location) }}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50" required>
                    @error('location')
                        <p class="text-red-500 text-xs mt-1">{{ $message }}</p>
                    @enderror
                </div>

                <div>
                    <label class="block text-gray-700" for="price">Price per Night ($)</label>
                    <input id="price" name="price" type="number" step="0.01" value="{{ old('price', $hotel->price) }}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50" required>
                    @error('price')
                        <p class="text-red-500 text-xs mt-1">{{ $message }}</p>
                    @enderror
                </div>

                <div>
                    <label class="block text-gray-700" for="description">Description</label>
                    <textarea id="description" name="description" rows="4" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50" required>{{ old('description', $hotel->description) }}</textarea>
                    @error('description')
                        <p class="text-red-500 text-xs mt-1">{{ $message }}</p>
                    @enderror
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-gray-700" for="image">Hotel Image</label>
                        <input id="image" name="image" type="file" class="mt-1 block w-full">
                        @if($hotel->image_url)
                            <div class="mt-2">
                                <p class="text-sm text-gray-600">Current Image:</p>
                                <img src="{{ asset($hotel->image_url) }}" alt="{{ $hotel->name }}" class="h-20 w-20 object-cover rounded mt-1">
                            </div>
                        @endif
                        @error('image')
                            <p class="text-red-500 text-xs mt-1">{{ $message }}</p>
                        @enderror
                    </div>

                    <div>
                        <label class="block text-gray-700" for="pdf">Hotel PDF Brochure</label>
                        <input id="pdf" name="pdf" type="file" class="mt-1 block w-full">
                        @if($hotel->pdf_url)
                            <div class="mt-2">
                                <p class="text-sm text-gray-600">Current PDF:</p>
                                <a href="{{ asset($hotel->pdf_url) }}" target="_blank" class="text-blue-600 hover:text-blue-900 text-sm">View Current PDF</a>
                            </div>
                        @endif
                        @error('pdf')
                            <p class="text-red-500 text-xs mt-1">{{ $message }}</p>
                        @enderror
                    </div>
                </div>

                <div>
                    <label class="block text-gray-700" for="status">Status</label>
                    <select id="status" name="status" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50">
                        <option value="active" {{ old('status', $hotel->status) == 'active' ? 'selected' : '' }}>Active</option>
                        <option value="inactive" {{ old('status', $hotel->status) == 'inactive' ? 'selected' : '' }}>Inactive</option>
                    </select>
                </div>
            </div>

            <div class="flex justify-end mt-6 space-x-3">
                <a href="{{ route('admin.hotels.index') }}" class="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded">
                    Cancel
                </a>
                <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded flex items-center">
                    <i class="fas fa-save mr-2"></i> Update Hotel
                </button>
            </div>
        </form>
    </div>
</div>
@endsection