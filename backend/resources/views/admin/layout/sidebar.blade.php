<aside
    class="bg-primary-900 text-white w-64 space-y-8 py-7 px-4 flex flex-col transform transition-all duration-300 ease-in-out">
    <!-- Logo -->
    <div class="flex items-center space-x-3 px-2 group">
        <div class="transform group-hover:scale-110 transition-transform duration-300">
            <img src="{{ asset("images/Uttarakhand-logo.png") }}" alt="" srcset="">
        </div>
        <div>
            <h1 class="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Yatrakosh
            </h1>
            <p class="text-primary-300 text-xs">Management Portal</p>
        </div>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 space-y-2">
        <a href="{{ route('admin.dashboard') }}"
            class="flex items-center space-x-3 py-3 px-4 rounded-xl sidebar-hover group {{ request()->routeIs('admin.dashboard') ? 'bg-primary-800 border-l-4 border-blue-500' : '' }}">
            <i
                class="fas fa-tachometer-alt w-5 text-center text-primary-300 group-hover:text-blue-400 transition-colors duration-200"></i>
            <span class="font-medium group-hover:text-white transition-colors duration-200">Dashboard</span>
        </a>

        <a href="{{ route('admin.hotels.index') }}"
            class="flex items-center space-x-3 py-3 px-4 rounded-xl sidebar-hover group {{ request()->routeIs('admin.hotels.*') ? 'bg-primary-800 border-l-4 border-blue-500' : '' }}">
            <i
                class="fas fa-hotel w-5 text-center text-primary-300 group-hover:text-blue-400 transition-colors duration-200"></i>
            <span class="font-medium group-hover:text-white transition-colors duration-200">Hotels</span>
        </a>

        <a href="{{ route('admin.vehicles.index') }}"
            class="flex items-center space-x-3 py-3 px-4 rounded-xl sidebar-hover group {{ request()->routeIs('admin.vehicles.*') ? 'bg-primary-800 border-l-4 border-blue-500' : '' }}">
            <i
                class="fas fa-car w-5 text-center text-primary-300 group-hover:text-blue-400 transition-colors duration-200"></i>
            <span class="font-medium group-hover:text-white transition-colors duration-200">Vehicles</span>
        </a>

        <a href="{{ route('admin.packages.index') }}"
            class="flex items-center space-x-3 py-3 px-4 rounded-xl sidebar-hover group {{ request()->routeIs('admin.packages.*') ? 'bg-primary-800 border-l-4 border-blue-500' : '' }}">
            <i
                class="fas fa-suitcase w-5 text-center text-primary-300 group-hover:text-blue-400 transition-colors duration-200"></i>
            <span class="font-medium group-hover:text-white transition-colors duration-200">Packages</span>
        </a>


        {{-- Add this to your admin sidebar --}}
        <a href="{{ route('admin.bookings.index') }}"
            class="flex items-center space-x-3 py-3 px-4 rounded-xl sidebar-hover group {{ request()->routeIs('admin.bookings.*') ? 'bg-primary-800 border-l-4 border-blue-500' : '' }}">
            <i
                class="fas fa-calendar-check w-5 text-center text-primary-300 group-hover:text-blue-400 transition-colors duration-200"></i>
            <span class="font-medium group-hover:text-white transition-colors duration-200">Bookings</span>
        </a>

        <!-- Gallery (Coming Soon) -->
        <a href="#" class="flex items-center space-x-3 py-3 px-4 rounded-xl sidebar-hover group opacity-70">
            <i
                class="fas fa-images w-5 text-center text-primary-300 group-hover:text-blue-400 transition-colors duration-200"></i>
            <span class="font-medium group-hover:text-white transition-colors duration-200">Gallery</span>
            <span class="bg-yellow-500 text-yellow-900 text-xs px-2 py-1 rounded-full ml-auto">Soon</span>
        </a>

        {{-- Add to your sidebar navigation --}}
        <a href="{{ route('admin.blogs.index') }}"
            class="flex items-center space-x-3 py-3 px-4 rounded-xl sidebar-hover group {{ request()->routeIs('admin.blogs.*') ? 'bg-primary-800 border-l-4 border-blue-500' : '' }}">
            <i
                class="fas fa-newspaper w-5 text-center text-primary-300 group-hover:text-blue-400 transition-colors duration-200"></i>
            <span class="font-medium group-hover:text-white transition-colors duration-200">Blogs</span>
        </a>
    </nav>
    {{-- Add to sidebar navigation --}}
    <a href="{{ route('admin.settings.index') }}"
        class="flex items-center space-x-3 py-3 px-4 rounded-xl sidebar-hover group {{ request()->routeIs('admin.settings.*') ? 'bg-primary-800 border-l-4 border-blue-500' : '' }}">
        <i
            class="fas fa-cog w-5 text-center text-primary-300 group-hover:text-blue-400 transition-colors duration-200"></i>
        <span class="font-medium group-hover:text-white transition-colors duration-200">Website Settings</span>
    </a>

    <!-- User Info -->
    <div class="border-t border-primary-700 pt-4">
        <div class="flex items-center space-x-3 px-2">
            <div
                class="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span class="font-bold text-white text-sm">{{ strtoupper(substr(Auth::user()->name, 0, 1)) }}</span>
            </div>
            <div class="flex-1 min-w-0">
                <p class="text-sm font-medium truncate">{{ Auth::user()->name }}</p>
                <p class="text-primary-400 text-xs truncate">Administrator</p>
            </div>
        </div>
    </div>
</aside>