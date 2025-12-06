@extends('admin.layout.master')

@section('title', 'Packages Management')

@section('content')
<div class="space-y-6">
    <!-- Header -->
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
                <h1 class="text-2xl font-bold text-primary-900">Packages Management</h1>
                <p class="text-primary-600 mt-1">Manage all tour packages in your system</p>
            </div>
            <a href="{{ route('admin.packages.create') }}" 
               class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg btn-primary flex items-center space-x-2 mt-4 lg:mt-0">
                <i class="fas fa-plus"></i>
                <span>Add New Package</span>
            </a>
        </div>
    </div>

    <!-- Packages Table -->
    <div class="bg-white rounded-2xl shadow-sm border border-primary-200 overflow-hidden">
        <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-primary-200">
                <thead class="bg-primary-50">
                    <tr>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Package</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Destination</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Duration</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Price</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Type</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Status</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody class="bg-white divide-y divide-primary-200">
                    @foreach($packages as $package)
                    <tr class="hover:bg-primary-50 transition-colors duration-150">
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="flex items-center">
                                <div class="flex-shrink-0 h-12 w-12">
                                    @if($package->image_url)
                                        <img class="h-12 w-12 rounded-lg object-cover" src="{{ asset('storage/' . $package->image_url) }}" alt="{{ $package->name }}">
                                    @else
                                        <div class="h-12 w-12 rounded-lg bg-primary-100 flex items-center justify-center">
                                            <i class="fas fa-suitcase text-primary-400"></i>
                                        </div>
                                    @endif
                                </div>
                                <div class="ml-4">
                                    <div class="text-sm font-semibold text-primary-900">{{ $package->name }}</div>
                                    <div class="text-sm text-primary-500">Max: {{ $package->max_people }} people</div>
                                </div>
                            </div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="text-sm text-primary-900">{{ $package->destination }}</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="text-sm text-primary-900">{{ $package->duration }}</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="text-sm font-semibold text-primary-900">₹{{ number_format($package->final_price, 2) }}</div>
                            @if($package->discount_price)
                            <div class="text-sm text-green-600">{{ $package->discount_percentage }}% off</div>
                            @endif
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="text-sm text-primary-900 capitalize">{{ $package->package_type }}</div>
                            @if($package->featured)
                            <span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800">
                                Featured
                            </span>
                            @endif
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium {{ $package->status == 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800' }}">
                                {{ ucfirst($package->status) }}
                            </span>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div class="flex items-center space-x-2">
                                <a href="{{ route('admin.packages.edit', $package->id) }}" 
                                   class="text-blue-600 hover:text-blue-900 transition-colors duration-200">
                                    <i class="fas fa-edit"></i>
                                </a>
                                <form action="{{ route('admin.packages.destroy', $package->id) }}" method="POST" 
                                      onsubmit="return confirm('Are you sure you want to delete this package?')">
                                    @csrf
                                    @method('DELETE')
                                    <button type="submit" class="text-red-600 hover:text-red-900 transition-colors duration-200">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </form>
                                @if($package->pdf_url)
                                <a href="{{ asset('storage/' . $package->pdf_url) }}" target="_blank" 
                                   class="text-green-600 hover:text-green-900 transition-colors duration-200">
                                    <i class="fas fa-file-pdf"></i>
                                </a>
                                @endif
                            </div>
                        </td>
                    </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    </div>

    <!-- Empty State -->
    @if($packages->isEmpty())
    <div class="text-center py-12 bg-white rounded-2xl border border-primary-200">
        <i class="fas fa-suitcase text-primary-300 text-6xl mb-4"></i>
        <h3 class="text-xl font-semibold text-primary-700 mb-2">No packages found</h3>
        <p class="text-primary-500 mb-6">Get started by adding your first tour package.</p>
        <a href="{{ route('admin.packages.create') }}" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg btn-primary">
            Add Your First Package
        </a>
    </div>
    @endif
</div>
@endsection