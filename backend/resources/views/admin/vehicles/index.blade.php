@extends('admin.layout.master')

@section('title', 'Vehicles Management')

@section('content')
<div class="space-y-6">
    <!-- Header -->
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
                <h1 class="text-2xl font-bold text-primary-900">Vehicles Management</h1>
                <p class="text-primary-600 mt-1">Manage all vehicles in your rental fleet</p>
            </div>
            <a href="{{ route('admin.vehicles.create') }}" 
               class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg btn-primary flex items-center space-x-2 mt-4 lg:mt-0">
                <i class="fas fa-plus"></i>
                <span>Add New Vehicle</span>
            </a>
        </div>
    </div>

    <!-- Vehicles Table -->
    <div class="bg-white rounded-2xl shadow-sm border border-primary-200 overflow-hidden">
        <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-primary-200">
                <thead class="bg-primary-50">
                    <tr>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Vehicle</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Type</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Fuel</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Seats</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Price/Day</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Status</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody class="bg-white divide-y divide-primary-200">
                    @foreach($vehicles as $vehicle)
                    <tr class="hover:bg-primary-50 transition-colors duration-150">
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="flex items-center">
                                <div class="flex-shrink-0 h-12 w-12">
                                    @if($vehicle->image_url)
                                        <img class="h-12 w-12 rounded-lg object-cover" src="{{ asset('storage/' . $vehicle->image_url) }}" alt="{{ $vehicle->name }}">
                                    @else
                                        <div class="h-12 w-12 rounded-lg bg-primary-100 flex items-center justify-center">
                                            <i class="fas fa-car text-primary-400"></i>
                                        </div>
                                    @endif
                                </div>
                                <div class="ml-4">
                                    <div class="text-sm font-semibold text-primary-900">{{ $vehicle->name }}</div>
                                    <div class="text-sm text-primary-500">{{ $vehicle->brand }} {{ $vehicle->model }}</div>
                                </div>
                            </div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="text-sm text-primary-900 capitalize">{{ $vehicle->vehicle_type }}</div>
                            <div class="text-sm text-primary-500 capitalize">{{ $vehicle->transmission }}</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="text-sm text-primary-900 capitalize">{{ $vehicle->fuel_type }}</div>
                            @if($vehicle->mileage)
                            <div class="text-sm text-primary-500">{{ $vehicle->mileage }} km/l</div>
                            @endif
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="text-sm text-primary-900">{{ $vehicle->seating_capacity }} Seater</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="text-sm font-semibold text-primary-900">₹{{ number_format($vehicle->price_per_day, 2) }}</div>
                            @if($vehicle->price_per_hour)
                            <div class="text-sm text-primary-500">₹{{ number_format($vehicle->price_per_hour, 2) }}/hour</div>
                            @endif
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium {{ $vehicle->status == 'available' ? 'bg-green-100 text-green-800' : ($vehicle->status == 'booked' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800') }}">
                                {{ ucfirst($vehicle->status) }}
                            </span>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div class="flex items-center space-x-2">
                                <a href="{{ route('admin.vehicles.edit', $vehicle->id) }}" 
                                   class="text-blue-600 hover:text-blue-900 transition-colors duration-200">
                                    <i class="fas fa-edit"></i>
                                </a>
                                <form action="{{ route('admin.vehicles.destroy', $vehicle->id) }}" method="POST" 
                                      onsubmit="return confirm('Are you sure you want to delete this vehicle?')">
                                    @csrf
                                    @method('DELETE')
                                    <button type="submit" class="text-red-600 hover:text-red-900 transition-colors duration-200">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </form>
                            </div>
                        </td>
                    </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    </div>

    <!-- Empty State -->
    @if($vehicles->isEmpty())
    <div class="text-center py-12 bg-white rounded-2xl border border-primary-200">
        <i class="fas fa-car text-primary-300 text-6xl mb-4"></i>
        <h3 class="text-xl font-semibold text-primary-700 mb-2">No vehicles found</h3>
        <p class="text-primary-500 mb-6">Get started by adding your first vehicle to the fleet.</p>
        <a href="{{ route('admin.vehicles.create') }}" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg btn-primary">
            Add Your First Vehicle
        </a>
    </div>
    @endif
</div>
@endsection