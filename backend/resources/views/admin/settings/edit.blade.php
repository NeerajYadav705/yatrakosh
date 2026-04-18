{{-- resources/views/admin/settings/edit.blade.php --}}
@extends('admin.layout.master')

@section('title', 'Edit ' . $setting->title)

@push('styles')
<style>
    .note-editor {
        border-radius: 0.5rem;
        border-color: #e2e8f0;
    }
    .note-editor .note-toolbar {
        background-color: #f8fafc;
        border-bottom-color: #e2e8f0;
    }
    .note-editor .note-editable {
        min-height: 400px;
        background-color: white;
    }
</style>
@endpush

@section('content')
<div class="space-y-6">
    <!-- Header -->
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        <div class="flex items-center justify-between">
            <div>
                <h1 class="text-2xl font-bold text-primary-900">Edit {{ $setting->title }}</h1>
                <p class="text-primary-600 mt-1">Update content for this page</p>
            </div>
            <a href="{{ route('admin.settings.index') }}" 
               class="bg-primary-200 text-primary-700 px-4 py-2 rounded-lg hover:bg-primary-300 transition">
                <i class="fas fa-arrow-left mr-2"></i>
                Back to Settings
            </a>
        </div>
    </div>

    <form action="{{ route('admin.settings.update', $setting->key) }}" method="POST" class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        @csrf
        @method('PUT')
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Left Column -->
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Page Title *</label>
                    <input type="text" name="title" value="{{ old('title', $setting->title) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    @error('title')
                        <p class="text-red-500 text-xs mt-1">{{ $message }}</p>
                    @enderror
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Slug</label>
                    <input type="text" value="{{ $setting->slug }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 bg-gray-50 text-gray-500" readonly>
                    <p class="text-xs text-primary-500 mt-1">URL: /{{ $setting->slug }}</p>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Status</label>
                    <select name="status" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="active" {{ old('status', $setting->status) == 'active' ? 'selected' : '' }}>Active</option>
                        <option value="inactive" {{ old('status', $setting->status) == 'inactive' ? 'selected' : '' }}>Inactive</option>
                    </select>
                </div>
            </div>

            <!-- Right Column -->
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Meta Title (SEO)</label>
                    <input type="text" name="meta_title" value="{{ old('meta_title', $setting->meta_title) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <p class="text-xs text-primary-500 mt-1">Leave empty to use page title</p>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Meta Description</label>
                    <textarea name="meta_description" rows="3" 
                              class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">{{ old('meta_description', $setting->meta_description) }}</textarea>
                    <p class="text-xs text-primary-500 mt-1">A brief description for search engines (max 160 characters)</p>
                </div>
            </div>
        </div>

        <!-- Content with Summernote -->
        <div class="mt-6 space-y-4">
            <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Page Content *</h3>
            <textarea id="summernote" name="content" class="hidden">{{ old('content', $setting->content) }}</textarea>
            @error('content')
                <p class="text-red-500 text-xs mt-1">{{ $message }}</p>
            @enderror
        </div>

        <!-- Submit Buttons -->
        <div class="flex justify-end space-x-4 mt-8 pt-6 border-t border-primary-200">
            <a href="{{ route('admin.settings.index') }}" 
               class="bg-primary-200 text-primary-700 px-6 py-2 rounded-lg hover:bg-primary-300 transition-colors duration-200">
                Cancel
            </a>
            <a href="/{{ $setting->slug }}" target="_blank" 
               class="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center space-x-2">
                <i class="fas fa-eye"></i>
                <span>Preview</span>
            </a>
            <button type="submit" 
                    class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2">
                <i class="fas fa-save"></i>
                <span>Update Page</span>
            </button>
        </div>
    </form>
</div>
@endsection

@push('scripts')
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/summernote@0.8.18/dist/summernote-lite.min.js"></script>
<script>
    $(document).ready(function() {
        $('#summernote').summernote({
            height: 500,
            placeholder: 'Write your page content here...',
            toolbar: [
                ['style', ['style']],
                ['font', ['bold', 'underline', 'italic', 'clear']],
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
                url: '{{ route("admin.settings.upload-image") }}',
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