@extends('admin.layout.master')

@section('title', 'Blog Management')

@section('header-buttons')
    <a href="{{ route('admin.blogs.create') }}" 
       class="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-2 px-4 rounded-lg btn-primary flex items-center space-x-2">
        <i class="fas fa-plus"></i>
        <span>Add New Post</span>
    </a>
@endsection

@section('content')
<div class="space-y-6">
    <!-- Header Card -->
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
                <h1 class="text-2xl font-bold text-primary-900">Blog Management</h1>
                <p class="text-primary-600 mt-1">Manage all blog posts</p>
            </div>
            <div class="mt-4 lg:mt-0">
                <div class="flex space-x-3">
                    <div class="relative">
                        <form method="GET" action="{{ route('admin.blogs.index') }}" class="flex">
                            <input type="text" name="search" placeholder="Search posts..." value="{{ request('search') }}"
                                   class="pl-10 pr-4 py-2 border border-primary-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 w-64">
                            <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-primary-400"></i>
                        </form>
                    </div>
                    <select name="status_filter" onchange="window.location.href='{{ route('admin.blogs.index') }}?status='+this.value" 
                            class="border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200">
                        <option value="">All Status</option>
                        <option value="published" {{ request('status') == 'published' ? 'selected' : '' }}>Published</option>
                        <option value="draft" {{ request('status') == 'draft' ? 'selected' : '' }}>Draft</option>
                    </select>
                </div>
            </div>
        </div>
    </div>

    <!-- Blogs Table -->
    <div class="bg-white rounded-2xl shadow-sm border border-primary-200 overflow-hidden">
        <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-primary-200">
                <thead class="bg-primary-50">
                    <tr>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Post</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Author</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Status</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Published Date</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Views</th>
                        <th class="px-6 py-4 text-left text-xs font-semibold text-primary-700 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody class="bg-white divide-y divide-primary-200">
                    @forelse($blogs as $blog)
                    <tr class="hover:bg-primary-50 transition-colors duration-150 group">
                        <td class="px-6 py-4">
                            <div class="flex items-center">
                                <div class="flex-shrink-0 h-12 w-12 relative">
                                    @if($blog->featured_image)
                                        <img class="h-12 w-12 rounded-lg object-cover shadow-sm" 
                                             src="{{ asset($blog->featured_image) }}" alt="{{ $blog->title }}">
                                    @else
                                        <div class="h-12 w-12 rounded-lg bg-primary-100 flex items-center justify-center">
                                            <i class="fas fa-newspaper text-primary-400"></i>
                                        </div>
                                    @endif
                                </div>
                                <div class="ml-4">
                                    <div class="text-sm font-semibold text-primary-900">
                                        {{ $blog->title }}
                                    </div>
                                    <div class="text-sm text-primary-500">
                                        {{ Str::limit(strip_tags($blog->excerpt), 50) }}
                                    </div>
                                </div>
                            </div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="text-sm text-primary-700">{{ $blog->author }}</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium {{ $blog->status == 'published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800' }}">
                                <span class="w-2 h-2 rounded-full {{ $blog->status == 'published' ? 'bg-green-500' : 'bg-yellow-500' }} mr-2"></span>
                                {{ ucfirst($blog->status) }}
                            </span>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="text-sm text-primary-700">{{ $blog->formatted_published_at ?? 'Not published' }}</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="text-sm text-primary-700">{{ number_format($blog->views) }}</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div class="flex items-center space-x-2">
                                <a href="{{ route('admin.blogs.edit', $blog->id) }}" 
                                   class="text-primary-600 hover:text-primary-900 transition-colors duration-200">
                                    <i class="fas fa-edit"></i>
                                </a>
                                <form action="{{ route('admin.blogs.destroy', $blog->id) }}" method="POST" 
                                      onsubmit="return confirm('Are you sure you want to delete this post?')">
                                    @csrf
                                    @method('DELETE')
                                    <button type="submit" class="text-red-600 hover:text-red-900 transition-colors duration-200">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </form>
                                @if($blog->status == 'published')
                                <a href="/blog/{{ $blog->slug }}" target="_blank" 
                                   class="text-blue-600 hover:text-blue-900 transition-colors duration-200">
                                    <i class="fas fa-external-link-alt"></i>
                                </a>
                                @endif
                            </div>
                        </td>
                    </tr>
                    @empty
                    <tr>
                        <td colspan="6" class="px-6 py-12 text-center">
                            <div class="flex flex-col items-center justify-center">
                                <i class="fas fa-newspaper text-5xl text-primary-300 mb-4"></i>
                                <h3 class="text-lg font-medium text-primary-900 mb-2">No Blog Posts Found</h3>
                                <p class="text-primary-500 mb-4">Get started by creating your first blog post</p>
                                <a href="{{ route('admin.blogs.create') }}" 
                                   class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                                    <i class="fas fa-plus mr-2"></i>Create New Post
                                </a>
                            </div>
                        </td>
                    </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
        
        <!-- Pagination -->
        @if($blogs->total() > 0)
        <div class="bg-primary-50 px-6 py-4 border-t border-primary-200">
            <div class="flex items-center justify-between">
                <div class="text-sm text-primary-700">
                    Showing <span class="font-semibold">{{ $blogs->firstItem() ?? 0 }}</span> to 
                    <span class="font-semibold">{{ $blogs->lastItem() ?? 0 }}</span> of 
                    <span class="font-semibold">{{ $blogs->total() }}</span> results
                </div>
                <div class="flex space-x-2">
                    {{ $blogs->appends(request()->query())->links() }}
                </div>
            </div>
        </div>
        @endif
    </div>
</div>
@endsection