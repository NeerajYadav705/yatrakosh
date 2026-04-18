{{-- resources/views/admin/settings/index.blade.php --}}
@extends('admin.layout.master')

@section('title', 'Website Settings')

@section('header-buttons')
    {{-- No create button as settings are pre-defined --}}
@endsection

@section('content')
<div class="space-y-6">
    <!-- Header Card -->
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        <div>
            <h1 class="text-2xl font-bold text-primary-900">Website Settings</h1>
            <p class="text-primary-600 mt-1">Manage dynamic pages and content for your website</p>
        </div>
    </div>

    <!-- Settings Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @foreach($settings as $setting)
        <div class="bg-white rounded-2xl shadow-sm border border-primary-200 overflow-hidden hover:shadow-lg transition-all duration-300">
            <div class="p-6">
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center space-x-3">
                        @if($setting->key == 'contact_us')
                            <i class="fas fa-envelope text-2xl text-blue-500"></i>
                        @elseif($setting->key == 'booking_guide')
                            <i class="fas fa-book text-2xl text-green-500"></i>
                        @elseif($setting->key == 'faqs')
                            <i class="fas fa-question-circle text-2xl text-yellow-500"></i>
                        @elseif($setting->key == 'privacy_policy')
                            <i class="fas fa-shield-alt text-2xl text-purple-500"></i>
                        @elseif($setting->key == 'terms_of_service')
                            <i class="fas fa-file-contract text-2xl text-red-500"></i>
                        @endif
                        <h3 class="text-lg font-bold text-primary-900">{{ $setting->title }}</h3>
                    </div>
                    <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium {{ $setting->status == 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800' }}">
                        {{ ucfirst($setting->status) }}
                    </span>
                </div>
                <p class="text-primary-600 text-sm mb-4 line-clamp-2">
                    {{ Str::limit(strip_tags($setting->content), 100) }}
                </p>
                <div class="flex items-center justify-between pt-4 border-t border-primary-200">
                    <span class="text-xs text-primary-500">Slug: {{ $setting->slug }}</span>
                    <a href="{{ route('admin.settings.edit', $setting->key) }}" 
                       class="inline-flex items-center text-blue-600 hover:text-blue-800 transition">
                        <i class="fas fa-edit mr-1"></i>
                        Edit
                    </a>
                </div>
            </div>
        </div>
        @endforeach
    </div>
</div>
@endsection