{{-- resources/views/admin/blogs/edit.blade.php --}}
@extends('admin.layout.master')

@section('title', 'Edit Blog Post')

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
    .image-preview {
        position: relative;
        display: inline-block;
        margin: 10px;
    }
    .image-preview img {
        width: 100px;
        height: 100px;
        object-fit: cover;
        border-radius: 0.5rem;
    }
    .remove-image {
        position: absolute;
        top: -8px;
        right: -8px;
        background: red;
        color: white;
        border-radius: 50%;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        font-size: 12px;
    }
</style>
@endpush

@section('content')
<div class="space-y-6">
    <!-- Header -->
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        <h1 class="text-2xl font-bold text-primary-900 mb-2">Edit Blog Post</h1>
        <p class="text-primary-600">Update your blog post content and settings</p>
    </div>

    <form action="{{ route('admin.blogs.update', $blog->id) }}" method="POST" enctype="multipart/form-data" class="bg-white rounded-2xl p-6 shadow-sm border border-primary-200">
        @csrf
        @method('PUT')
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Left Column -->
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Post Title *</label>
                    <input type="text" name="title" value="{{ old('title', $blog->title) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    @error('title')
                        <p class="text-red-500 text-xs mt-1">{{ $message }}</p>
                    @enderror
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Slug</label>
                    <input type="text" value="{{ $blog->slug }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 bg-gray-50 text-gray-500" readonly>
                    <p class="text-xs text-primary-500 mt-1">Slug is auto-generated from the title</p>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Author</label>
                    <input type="text" name="author" value="{{ old('author', $blog->author) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    @error('author')
                        <p class="text-red-500 text-xs mt-1">{{ $message }}</p>
                    @enderror
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Excerpt (Short Description)</label>
                    <textarea name="excerpt" rows="3" 
                              class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">{{ old('excerpt', $blog->excerpt) }}</textarea>
                    <p class="text-xs text-primary-500 mt-1">A brief summary of the post (max 500 characters)</p>
                    @error('excerpt')
                        <p class="text-red-500 text-xs mt-1">{{ $message }}</p>
                    @enderror
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Featured Image</label>
                    <input type="file" name="featured_image" accept="image/*" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    @if($blog->featured_image)
                        <div class="mt-2">
                            <p class="text-sm text-primary-600 mb-1">Current Featured Image:</p>
                            <div class="image-preview">
                                <img src="{{ asset($blog->featured_image) }}" alt="Featured Image">
                                <button type="button" class="remove-image" onclick="removeFeaturedImage()">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                        </div>
                    @endif
                    <p class="text-xs text-primary-500 mt-1">Recommended size: 1200x630 pixels</p>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Gallery Images</label>
                    <input type="file" name="gallery_images[]" multiple accept="image/*" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    @if($blog->gallery_images && count($blog->gallery_images) > 0)
                        <div class="mt-2">
                            <p class="text-sm text-primary-600 mb-1">Current Gallery Images:</p>
                            <div class="flex flex-wrap gap-2">
                                @foreach($blog->gallery_images as $index => $image)
                                    <div class="image-preview">
                                        <img src="{{ asset($image) }}" alt="Gallery Image">
                                        <button type="button" class="remove-image" onclick="removeGalleryImage({{ $index }})">
                                            <i class="fas fa-times"></i>
                                        </button>
                                    </div>
                                @endforeach
                            </div>
                        </div>
                    @endif
                    <p class="text-xs text-primary-500 mt-1">You can select multiple images for the post gallery</p>
                </div>
            </div>

            <!-- Right Column -->
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Status</label>
                    <select name="status" class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="draft" {{ old('status', $blog->status) == 'draft' ? 'selected' : '' }}>Draft</option>
                        <option value="published" {{ old('status', $blog->status) == 'published' ? 'selected' : '' }}>Published</option>
                    </select>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Publish Date</label>
                    <input type="datetime-local" name="published_at" value="{{ old('published_at', $blog->published_at ? $blog->published_at->format('Y-m-d\TH:i') : '') }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <p class="text-xs text-primary-500 mt-1">Leave empty to use current date/time when publishing</p>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Views</label>
                    <input type="number" name="views" value="{{ old('views', $blog->views) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 bg-gray-50 text-gray-500" readonly>
                    <p class="text-xs text-primary-500 mt-1">Views are automatically incremented when someone reads the post</p>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Meta Title (SEO)</label>
                    <input type="text" name="meta_title" value="{{ old('meta_title', $blog->meta_title) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <p class="text-xs text-primary-500 mt-1">Leave empty to use the post title</p>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Meta Description</label>
                    <textarea name="meta_description" rows="3" 
                              class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">{{ old('meta_description', $blog->meta_description) }}</textarea>
                    <p class="text-xs text-primary-500 mt-1">A brief description for search engines (max 160 characters)</p>
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary-700 mb-2">Meta Keywords</label>
                    <input type="text" name="meta_keywords" value="{{ old('meta_keywords', $blog->meta_keywords) }}" 
                           class="w-full border border-primary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                           placeholder="yoga, meditation, wellness, uttarakhand">
                    <p class="text-xs text-primary-500 mt-1">Comma-separated keywords for SEO</p>
                </div>
            </div>
        </div>

        <!-- Content with Summernote -->
        <div class="mt-6 space-y-4">
            <h3 class="text-lg font-semibold text-primary-900 border-b border-primary-200 pb-2">Content *</h3>
            <textarea id="summernote" name="content" class="hidden">{{ old('content', $blog->content) }}</textarea>
            @error('content')
                <p class="text-red-500 text-xs mt-1">{{ $message }}</p>
            @enderror
        </div>

        <!-- Submit Buttons -->
        <div class="flex justify-end space-x-4 mt-8 pt-6 border-t border-primary-200">
            <a href="{{ route('admin.blogs.index') }}" 
               class="bg-primary-200 text-primary-700 px-6 py-2 rounded-lg hover:bg-primary-300 transition-colors duration-200">
                Cancel
            </a>
            <a href="/blog/{{ $blog->slug }}" target="_blank" 
               class="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center space-x-2">
                <i class="fas fa-eye"></i>
                <span>Preview</span>
            </a>
            <button type="submit" 
                    class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2">
                <i class="fas fa-save"></i>
                <span>Update Post</span>
            </button>
        </div>
    </form>
</div>

<!-- Hidden form for removing images -->
<form id="removeFeaturedImageForm" action="{{ route('admin.blogs.remove-featured', $blog->id) }}" method="POST" style="display: none;">
    @csrf
    @method('DELETE')
</form>

<form id="removeGalleryImageForm" action="{{ route('admin.blogs.remove-gallery', $blog->id) }}" method="POST" style="display: none;">
    @csrf
    @method('DELETE')
    <input type="hidden" name="image_index" id="galleryImageIndex">
</form>
@endsection

@push('scripts')
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/summernote@0.8.18/dist/summernote-lite.min.js"></script>
<script>
    $(document).ready(function() {
        $('#summernote').summernote({
            height: 500,
            placeholder: 'Write your blog post content here...',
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
                url: '{{ route("admin.blogs.upload-image") }}',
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
    
    function removeFeaturedImage() {
        if (confirm('Are you sure you want to remove the featured image?')) {
            document.getElementById('removeFeaturedImageForm').submit();
        }
    }
    
    function removeGalleryImage(index) {
        if (confirm('Are you sure you want to remove this gallery image?')) {
            document.getElementById('galleryImageIndex').value = index;
            document.getElementById('removeGalleryImageForm').submit();
        }
    }
</script>
@endpush