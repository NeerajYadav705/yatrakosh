{{-- resources/views/admin/layout/master.blade.php --}}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Admin - Yatrakosh')</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    
    <!-- Summernote CSS -->
    <link href="https://cdn.jsdelivr.net/npm/summernote@0.8.18/dist/summernote-lite.min.css" rel="stylesheet">
    
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: {
                            50: '#f8fafc',
                            100: '#f1f5f9',
                            200: '#e2e8f0',
                            300: '#cbd5e1',
                            400: '#94a3b8',
                            500: '#64748b',
                            600: '#475569',
                            700: '#334155',
                            800: '#1e293b',
                            900: '#0f172a',
                        }
                    },
                    animation: {
                        'fade-in': 'fadeIn 0.5s ease-in-out',
                        'slide-in': 'slideIn 0.3s ease-out',
                        'bounce-sm': 'bounceSm 0.5s ease-in-out',
                    },
                    keyframes: {
                        fadeIn: {
                            '0%': { opacity: '0' },
                            '100%': { opacity: '1' },
                        },
                        slideIn: {
                            '0%': { transform: 'translateX(-100%)' },
                            '100%': { transform: 'translateX(0)' },
                        },
                        bounceSm: {
                            '0%, 100%': { transform: 'scale(1)' },
                            '50%': { transform: 'scale(1.05)' },
                        }
                    }
                }
            }
        }
    </script>
    <style>
        .sidebar-hover {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .sidebar-hover:hover {
            transform: translateX(4px);
            background: linear-gradient(90deg, rgba(59, 130, 246, 0.1) 0%, transparent 100%);
        }
        .card-hover {
            transition: all 0.3s ease;
        }
        .card-hover:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
        .btn-primary {
            transition: all 0.3s ease;
        }
        .btn-primary:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
        }
        
        /* Summernote Custom Styles */
        .note-editor {
            border-radius: 0.5rem;
            border-color: #e2e8f0;
        }
        .note-editor.note-frame {
            border-color: #e2e8f0;
        }
        .note-editor .note-toolbar {
            background-color: #f8fafc;
            border-bottom-color: #e2e8f0;
            border-radius: 0.5rem 0.5rem 0 0;
        }
        .note-editor .note-editable {
            min-height: 300px;
            background-color: white;
        }
        .note-editor .note-editable:focus {
            outline: none;
        }
    </style>
    @stack('styles')
</head>
<body class="bg-primary-50 font-sans antialiased">
    <div class="flex h-screen overflow-hidden">
        <!-- Sidebar -->
        @include('admin.layout.sidebar')

        <div class="flex-1 flex flex-col">
            <!-- Header -->
            @include('admin.layout.header')

            <!-- Main Content -->
            <main class="flex-1 overflow-x-hidden overflow-y-auto bg-primary-50 p-6 transition-all duration-300">
                <!-- Notifications -->
                @if(session('success'))
                    <div class="bg-green-50 border-l-4 border-green-500 p-4 mb-6 animate-fade-in rounded-r-lg shadow-sm">
                        <div class="flex items-center">
                            <i class="fas fa-check-circle text-green-500 mr-3"></i>
                            <p class="text-green-700 font-medium">{{ session('success') }}</p>
                            <button class="ml-auto text-green-500 hover:text-green-700 transition-colors duration-200">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>
                    </div>
                @endif

                @if(session('error'))
                    <div class="bg-red-50 border-l-4 border-red-500 p-4 mb-6 animate-fade-in rounded-r-lg shadow-sm">
                        <div class="flex items-center">
                            <i class="fas fa-exclamation-circle text-red-500 mr-3"></i>
                            <p class="text-red-700 font-medium">{{ session('error') }}</p>
                            <button class="ml-auto text-red-500 hover:text-red-700 transition-colors duration-200">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>
                    </div>
                @endif

                <!-- Page Content -->
                <div class="animate-fade-in">
                    @yield('content')
                </div>
            </main>

            <!-- Footer -->
            @include('admin.layout.footer')
        </div>
    </div>

    <!-- jQuery (required for Summernote) -->
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    
    <!-- Summernote JS -->
    <script src="https://cdn.jsdelivr.net/npm/summernote@0.8.18/dist/summernote-lite.min.js"></script>
    
    <script>
        // Micro-interactions
        document.addEventListener('DOMContentLoaded', function() {
            // Add hover effects to table rows
            const tableRows = document.querySelectorAll('tbody tr');
            tableRows.forEach(row => {
                row.addEventListener('mouseenter', function() {
                    this.classList.add('bg-primary-50', 'transition-colors', 'duration-200');
                });
                row.addEventListener('mouseleave', function() {
                    this.classList.remove('bg-primary-50');
                });
            });

            // Button click animations
            const buttons = document.querySelectorAll('button, a');
            buttons.forEach(button => {
                button.addEventListener('click', function(e) {
                    if (this.classList.contains('btn-primary')) {
                        this.classList.add('animate-bounce-sm');
                        setTimeout(() => {
                            this.classList.remove('animate-bounce-sm');
                        }, 500);
                    }
                });
            });

            // Auto-dismiss alerts
            const alerts = document.querySelectorAll('[class*="bg-"] .fa-times');
            alerts.forEach(alert => {
                alert.addEventListener('click', function() {
                    this.closest('[class*="bg-"]').style.opacity = '0';
                    setTimeout(() => {
                        this.closest('[class*="bg-"]').remove();
                    }, 300);
                });
            });
        });
    </script>
    
    @stack('scripts')
</body>
</html>