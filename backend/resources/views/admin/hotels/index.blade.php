{{-- resources/views/admin/hotels/index.blade.php --}}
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
                        <form method="GET" action="{{ route('admin.hotels.index') }}" class="flex">
                            <input type="text" name="search" placeholder="Search hotels..." value="{{ request('search') }}"
                                   class="pl-10 pr-4 py-2 border border-primary-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 w-64">
                            <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-primary-400"></i>
                        </form>
                    </div>
                    <select name="status_filter" onchange="window.location.href='{{ route('admin.hotels.index') }}?status='+this.value + (document.querySelector('input[name=\"search\"]').value ? '&search='+document.querySelector('input[name=\"search\"]').value : '')" 
                            class="border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200">
                        <option value="">All Status</option>
                        <option value="active" {{ request('status') == 'active' ? 'selected' : '' }}>Active</option>
                        <option value="inactive" {{ request('status') == 'inactive' ? 'selected' : '' }}>Inactive</option>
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
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Hotel</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Location</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Price</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Rating</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Amenities</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Status</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody class="bg-white divide-y divide-primary-200">
                    @forelse($hotels as $hotel)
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
                                </div>
                                <div class="ml-4">
                                    <div class="text-sm font-semibold text-primary-900 group-hover:text-primary-800 transition-colors duration-200">
                                        {{ $hotel->name }}
                                    </div>
                                    <div class="text-sm text-primary-500">
                                        {{ Str::limit(strip_tags($hotel->description), 50) }}
                                    </div>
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
                            <div class="text-sm font-semibold text-primary-900">₹{{ number_format($hotel->price, 2) }}</div>
                            <div class="text-xs text-primary-500">per night</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="flex items-center">
                                @for($i = 1; $i <= 5; $i++)
                                    @if($i <= ($hotel->star_rating ?? 3))
                                        <i class="fas fa-star text-yellow-400 text-sm"></i>
                                    @else
                                        <i class="far fa-star text-gray-300 text-sm"></i>
                                    @endif
                                @endfor
                                <span class="ml-2 text-sm text-primary-600">({{ $hotel->star_rating ?? 3 }})</span>
                            </div>
                        </td>
                        <td class="px-6 py-4">
                            <div class="flex flex-wrap gap-1">
                                @if($hotel->wifi)
                                    <span class="inline-flex items-center px-2 py-1 rounded-md text-xs bg-blue-100 text-blue-700">
                                        <i class="fas fa-wifi mr-1 text-xs"></i> WiFi
                                    </span>
                                @endif
                                @if($hotel->parking)
                                    <span class="inline-flex items-center px-2 py-1 rounded-md text-xs bg-green-100 text-green-700">
                                        <i class="fas fa-parking mr-1 text-xs"></i> Parking
                                    </span>
                                @endif
                                @if($hotel->swimming_pool)
                                    <span class="inline-flex items-center px-2 py-1 rounded-md text-xs bg-cyan-100 text-cyan-700">
                                        <i class="fas fa-swimmer mr-1 text-xs"></i> Pool
                                    </span>
                                @endif
                                @php
                                    $moreAmenities = collect([
                                        $hotel->restaurant, $hotel->gym, $hotel->spa, 
                                        $hotel->room_service, $hotel->airport_shuttle
                                    ])->filter()->count();
                                @endphp
                                @if($moreAmenities > 0)
                                    <span class="text-xs text-primary-500">+{{ $moreAmenities }} more</span>
                                @endif
                            </div>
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
                    @empty
                    <tr>
                        <td colspan="7" class="px-6 py-12 text-center">
                            <div class="flex flex-col items-center justify-center">
                                <i class="fas fa-hotel text-5xl text-primary-300 mb-4"></i>
                                <h3 class="text-lg font-medium text-primary-900 mb-2">No Hotels Found</h3>
                                <p class="text-primary-500 mb-4">Get started by adding your first hotel</p>
                                <a href="{{ route('admin.hotels.create') }}" 
                                   class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                                    <i class="fas fa-plus mr-2"></i>Add New Hotel
                                </a>
                            </div>
                        </td>
                    </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
        
        <!-- Pagination -->
        @if($hotels->total() > 0)
        <div class="bg-primary-50 px-6 py-4 border-t border-primary-200">
            <div class="flex items-center justify-between">
                <div class="text-sm text-primary-700">
                    Showing <span class="font-semibold">{{ $hotels->firstItem() ?? 0 }}</span> to 
                    <span class="font-semibold">{{ $hotels->lastItem() ?? 0 }}</span> of 
                    <span class="font-semibold">{{ $hotels->total() }}</span> results
                </div>
                <div class="flex space-x-2">
                    {{ $hotels->appends(request()->query())->links() }}
                </div>
            </div>
        </div>
        @endif
    </div>
</div>
@endsection