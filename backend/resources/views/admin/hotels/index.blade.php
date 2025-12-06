@extends('admin.layout.master')

@section('title', 'Hotels Management')

@section('header-buttons')
    <a href="{{ route('admin.hotels.create') }}" 
       class="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-2 px-4 rounded-lg btn-primary flex items-center space-x-2">
        <i class="fas fa-plus"></i>
        <span>Add New Hotel</span>
    </a>
@endsection

@section('content')
<div class="space-y-6">
    <!-- Header Card -->
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
                <h1 class="text-2xl font-bold text-primary-900">Hotels Management</h1>
                <p class="text-primary-600 mt-1">Manage all hotels in your system</p>
            </div>
            <div class="mt-4 lg:mt-0">
                <div class="flex space-x-3">
                    <div class="relative">
                        <input type="text" placeholder="Search hotels..." 
                               class="pl-10 pr-4 py-2 border border-primary-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 w-64">
                        <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-primary-400"></i>
                    </div>
                    <select class="border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200">
                        <option>All Status</option>
                        <option>Active</option>
                        <option>Inactive</option>
                    </select>
                </div>
            </div>
        </div>
    </div>

    <!-- Hotels Table -->
    <div class="bg-white rounded-2xl shadow-sm border border-primary-200 overflow-hidden">
        <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-primary-200">
                <thead class="bg-primary-50">
                    <tr>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Hotel</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Location</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Price</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Status</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody class="bg-white divide-y divide-primary-200">
                    @foreach($hotels as $hotel)
                    <tr class="hover:bg-primary-50 transition-colors duration-150 group">
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="flex items-center">
                                <div class="flex-shrink-0 h-12 w-12 relative">
                                    @if($hotel->image_url)
                                        <img class="h-12 w-12 rounded-lg object-cover shadow-sm group-hover:shadow-md transition-shadow duration-200" 
                                             src="{{ asset($hotel->image_url) }}" alt="{{ $hotel->name }}">
                                    @else
                                        <div class="h-12 w-12 rounded-lg bg-primary-100 flex items-center justify-center group-hover:bg-primary-200 transition-colors duration-200">
                                            <i class="fas fa-hotel text-primary-400"></i>
                                        </div>
                                    @endif
                                    <div class="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center">
                                        <i class="fas fa-star text-white text-xs"></i>
                                    </div>
                                </div>
                                <div class="ml-4">
                                    <div class="text-sm font-semibold text-primary-900 group-hover:text-primary-800 transition-colors duration-200">
                                        {{ $hotel->name }}
                                    </div>
                                    <div class="text-sm text-primary-500">{{ Str::limit($hotel->description, 30) }}</div>
                                </div>
                            </div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="flex items-center text-sm text-primary-700">
                                <i class="fas fa-map-marker-alt text-primary-400 mr-2"></i>
                                {{ $hotel->location }}
                            </div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="text-sm font-semibold text-primary-900">${{ number_format($hotel->price, 2) }}</div>
                            <div class="text-xs text-primary-500">per night</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium {{ $hotel->status == 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800' }} transition-colors duration-200">
                                <span class="w-2 h-2 rounded-full {{ $hotel->status == 'active' ? 'bg-green-500' : 'bg-red-500' }} mr-2"></span>
                                {{ ucfirst($hotel->status) }}
                            </span>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div class="flex items-center space-x-2">
                                <a href="{{ route('admin.hotels.edit', $hotel->id) }}" 
                                   class="text-primary-600 hover:text-primary-900 transition-colors duration-200 group/edit">
                                    <i class="fas fa-edit group-hover/edit:scale-110 transition-transform duration-200"></i>
                                </a>
                                <form action="{{ route('admin.hotels.destroy', $hotel->id) }}" method="POST" 
                                      onsubmit="return confirm('Are you sure you want to delete this hotel?')">
                                    @csrf
                                    @method('DELETE')
                                    <button type="submit" 
                                            class="text-red-600 hover:text-red-900 transition-colors duration-200 group/delete">
                                        <i class="fas fa-trash group-hover/delete:scale-110 transition-transform duration-200"></i>
                                    </button>
                                </form>
                                @if($hotel->pdf_url)
                                <a href="{{ asset($hotel->pdf_url) }}" target="_blank" 
                                   class="text-blue-600 hover:text-blue-900 transition-colors duration-200 group/pdf">
                                    <i class="fas fa-file-pdf group-hover/pdf:scale-110 transition-transform duration-200"></i>
                                </a>
                                @endif
                            </div>
                        </td>
                    </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
        
        <!-- Pagination -->
        <div class="bg-primary-50 px-6 py-4 border-t border-primary-200">
            <div class="flex items-center justify-between">
                <div class="text-sm text-primary-700">
                    Showing <span class="font-semibold">1</span> to <span class="font-semibold">10</span> of 
                    <span class="font-semibold">{{ $hotels->count() }}</span> results
                </div>
                <div class="flex space-x-2">
                    <button class="px-3 py-1 border border-primary-300 rounded-lg text-primary-700 hover:bg-white transition-colors duration-200">
                        Previous
                    </button>
                    <button class="px-3 py-1 border border-primary-300 rounded-lg text-primary-700 hover:bg-white transition-colors duration-200">
                        Next
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection