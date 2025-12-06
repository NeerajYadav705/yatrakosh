@extends('admin.layout.master')

@section('title', 'Admin Dashboard')

@section('content')
<div class="space-y-6">
    <!-- Welcome Card -->
    <div class="bg-gradient-to-r from-primary-800 to-primary-900 rounded-2xl p-8 text-white card-hover transform transition-all duration-300">
        <div class="flex items-center justify-between">
            <div>
                <h1 class="text-3xl font-bold mb-2">Welcome back, {{ Auth::user()->name }}! 👋</h1>
                <p class="text-primary-200 text-lg">Here's what's happening with your hotels today.</p>
            </div>
            <div class="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                <i class="fas fa-chart-line text-3xl text-blue-400"></i>
            </div>
        </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <!-- Total Hotels -->
        <div class="bg-white rounded-xl p-6 shadow-sm border border-primary-200 card-hover group">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-primary-600 text-sm font-medium">Total Hotels</p>
                    <h3 class="text-2xl font-bold text-primary-900 mt-1">24</h3>
                    <p class="text-green-600 text-xs mt-2 flex items-center">
                        <i class="fas fa-arrow-up mr-1"></i>
                        12% from last month
                    </p>
                </div>
                <div class="bg-blue-50 p-3 rounded-lg group-hover:bg-blue-100 transition-colors duration-200">
                    <i class="fas fa-hotel text-blue-600 text-xl"></i>
                </div>
            </div>
        </div>

        <!-- Active Hotels -->
        <div class="bg-white rounded-xl p-6 shadow-sm border border-primary-200 card-hover group">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-primary-600 text-sm font-medium">Active Hotels</p>
                    <h3 class="text-2xl font-bold text-primary-900 mt-1">18</h3>
                    <p class="text-green-600 text-xs mt-2 flex items-center">
                        <i class="fas fa-check-circle mr-1"></i>
                        75% active rate
                    </p>
                </div>
                <div class="bg-green-50 p-3 rounded-lg group-hover:bg-green-100 transition-colors duration-200">
                    <i class="fas fa-check-circle text-green-600 text-xl"></i>
                </div>
            </div>
        </div>

        <!-- Total Revenue -->
        <div class="bg-white rounded-xl p-6 shadow-sm border border-primary-200 card-hover group">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-primary-600 text-sm font-medium">Total Revenue</p>
                    <h3 class="text-2xl font-bold text-primary-900 mt-1">$42.8K</h3>
                    <p class="text-green-600 text-xs mt-2 flex items-center">
                        <i class="fas fa-arrow-up mr-1"></i>
                        8.2% increase
                    </p>
                </div>
                <div class="bg-purple-50 p-3 rounded-lg group-hover:bg-purple-100 transition-colors duration-200">
                    <i class="fas fa-dollar-sign text-purple-600 text-xl"></i>
                </div>
            </div>
        </div>

        <!-- Pending Reviews -->
        <div class="bg-white rounded-xl p-6 shadow-sm border border-primary-200 card-hover group">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-primary-600 text-sm font-medium">Pending Reviews</p>
                    <h3 class="text-2xl font-bold text-primary-900 mt-1">7</h3>
                    <p class="text-orange-600 text-xs mt-2 flex items-center">
                        <i class="fas fa-clock mr-1"></i>
                        Needs attention
                    </p>
                </div>
                <div class="bg-orange-50 p-3 rounded-lg group-hover:bg-orange-100 transition-colors duration-200">
                    <i class="fas fa-clock text-orange-600 text-xl"></i>
                </div>
            </div>
        </div>
    </div>

    <!-- Quick Actions & Recent Activity -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Quick Actions -->
        <div class="bg-white rounded-xl p-6 shadow-sm border border-primary-200">
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-lg font-semibold text-primary-900">Quick Actions</h3>
                <i class="fas fa-bolt text-primary-400"></i>
            </div>
            <div class="grid grid-cols-2 gap-4">
                <a href="{{ route('admin.hotels.create') }}" 
                   class="bg-primary-50 hover:bg-primary-100 border border-primary-200 rounded-lg p-4 text-center transition-all duration-200 group hover:border-primary-300">
                    <i class="fas fa-plus text-blue-600 text-lg mb-2 group-hover:scale-110 transition-transform"></i>
                    <p class="text-sm font-medium text-primary-900">Add Hotel</p>
                </a>
                <a href="{{ route('admin.hotels.index') }}" 
                   class="bg-primary-50 hover:bg-primary-100 border border-primary-200 rounded-lg p-4 text-center transition-all duration-200 group hover:border-primary-300">
                    <i class="fas fa-list text-green-600 text-lg mb-2 group-hover:scale-110 transition-transform"></i>
                    <p class="text-sm font-medium text-primary-900">View All</p>
                </a>
                <a href="#" 
                   class="bg-primary-50 hover:bg-primary-100 border border-primary-200 rounded-lg p-4 text-center transition-all duration-200 group hover:border-primary-300">
                    <i class="fas fa-chart-bar text-purple-600 text-lg mb-2 group-hover:scale-110 transition-transform"></i>
                    <p class="text-sm font-medium text-primary-900">Reports</p>
                </a>
                <a href="#" 
                   class="bg-primary-50 hover:bg-primary-100 border border-primary-200 rounded-lg p-4 text-center transition-all duration-200 group hover:border-primary-300">
                    <i class="fas fa-cog text-orange-600 text-lg mb-2 group-hover:scale-110 transition-transform"></i>
                    <p class="text-sm font-medium text-primary-900">Settings</p>
                </a>
            </div>
        </div>

        <!-- Recent Activity -->
        <div class="bg-white rounded-xl p-6 shadow-sm border border-primary-200">
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-lg font-semibold text-primary-900">Recent Activity</h3>
                <i class="fas fa-history text-primary-400"></i>
            </div>
            <div class="space-y-4">
                <div class="flex items-center space-x-3 p-3 rounded-lg bg-primary-50 hover:bg-primary-100 transition-colors duration-200">
                    <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <i class="fas fa-plus text-green-600 text-xs"></i>
                    </div>
                    <div class="flex-1">
                        <p class="text-sm font-medium text-primary-900">New hotel added</p>
                        <p class="text-xs text-primary-500">Luxury Resort & Spa</p>
                    </div>
                    <span class="text-xs text-primary-400">2h ago</span>
                </div>
                <div class="flex items-center space-x-3 p-3 rounded-lg bg-primary-50 hover:bg-primary-100 transition-colors duration-200">
                    <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <i class="fas fa-edit text-blue-600 text-xs"></i>
                    </div>
                    <div class="flex-1">
                        <p class="text-sm font-medium text-primary-900">Hotel updated</p>
                        <p class="text-xs text-primary-500">Beachfront Villa</p>
                    </div>
                    <span class="text-xs text-primary-400">5h ago</span>
                </div>
                <div class="flex items-center space-x-3 p-3 rounded-lg bg-primary-50 hover:bg-primary-100 transition-colors duration-200">
                    <div class="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                        <i class="fas fa-star text-orange-600 text-xs"></i>
                    </div>
                    <div class="flex-1">
                        <p class="text-sm font-medium text-primary-900">New review received</p>
                        <p class="text-xs text-primary-500">Mountain Lodge</p>
                    </div>
                    <span class="text-xs text-primary-400">1d ago</span>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection