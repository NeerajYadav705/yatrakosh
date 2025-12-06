<header class="bg-white shadow-sm border-b border-primary-200">
    <div class="flex justify-between items-center px-6 py-4">
        <div class="flex items-center space-x-4">
            <h1 class="text-2xl font-bold text-primary-800 animate-fade-in">
                @yield('title', 'Dashboard')
            </h1>
            @yield('header-buttons')
        </div>

        <div class="flex items-center space-x-4">
            <!-- Notifications -->
            <button class="relative p-2 text-primary-500 hover:text-primary-700 hover:bg-primary-100 rounded-lg transition-all duration-200 group">
                <i class="fas fa-bell"></i>
                <span class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center transform group-hover:scale-110 transition-transform">
                    3
                </span>
            </button>

            <!-- User Menu -->
            <div class="relative group">
                <button class="flex items-center space-x-3 p-2 rounded-lg hover:bg-primary-50 transition-colors duration-200">
                    <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <span class="font-bold text-white text-sm">{{ strtoupper(substr(Auth::user()->name, 0, 1)) }}</span>
                    </div>
                    <span class="text-primary-700 font-medium hidden md:block">{{ Auth::user()->name }}</span>
                    <i class="fas fa-chevron-down text-primary-400 text-xs transition-transform group-hover:rotate-180 duration-200"></i>
                </button>

                <!-- Dropdown Menu -->
                <div class="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-primary-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
                    <div class="py-1">
                        <a href="#" class="flex items-center space-x-2 px-4 py-2 text-sm text-primary-700 hover:bg-primary-50 transition-colors duration-150">
                            <i class="fas fa-user w-4"></i>
                            <span>Profile</span>
                        </a>
                        <a href="#" class="flex items-center space-x-2 px-4 py-2 text-sm text-primary-700 hover:bg-primary-50 transition-colors duration-150">
                            <i class="fas fa-cog w-4"></i>
                            <span>Settings</span>
                        </a>
                        <div class="border-t border-primary-200 my-1"></div>
                        <form method="POST" action="{{ route('logout') }}">
                            @csrf
                            <button type="submit" class="flex items-center space-x-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors duration-150">
                                <i class="fas fa-sign-out-alt w-4"></i>
                                <span>Logout</span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</header>