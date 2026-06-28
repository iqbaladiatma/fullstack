<script lang="ts">
    // Mock user data for now
    let user = {
        name: 'Iqbal Adiatma'
    };
</script>

<svelte:head>
    <title>Dashboard - Iqbal World</title>
</svelte:head>

<div class="py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto">
        <!-- Welcome Card -->
        <div class="bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 overflow-hidden shadow-xl rounded-2xl mb-8">
            <div class="p-8">
                <div class="flex items-center justify-between">
                    <div>
                        <h3 class="text-2xl font-bold text-[#1b1b1b] mb-2">Welcome back, {user.name}!</h3>
                        <p class="text-gray-600">You're successfully logged in to IQBAL WORLD platform.</p>
                    </div>
                    <div class="w-16 h-16 bg-gradient-to-r from-[#e11a21] to-[#e11a21] rounded-2xl flex items-center justify-center shadow-lg shadow-[#e11a21]/25">
                        <svg class="w-8 h-8 text-[#1b1b1b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    </div>
                </div>
            </div>
        </div>

        <!-- Quick Actions -->
        <div class="grid md:grid-cols-3 gap-6 mb-8">
            <a href="/portfolio" class="bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 hover:bg-gray-800/70 transition-all duration-300 group">
                <div class="w-12 h-12 bg-gradient-to-r from-[#e11a21] to-[#e11a21] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg class="w-6 h-6 text-[#1b1b1b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                    </svg>
                </div>
                <h3 class="text-lg font-semibold text-[#1b1b1b] mb-2">View Portfolio</h3>
                <p class="text-gray-600 text-sm">Explore my projects and skills showcase</p>
            </a>

            <a href="/profile" class="bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 hover:bg-gray-800/70 transition-all duration-300 group">
                <div class="w-12 h-12 bg-gradient-to-r from-[#e11a21] to-[#fecf3a] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg class="w-6 h-6 text-[#1b1b1b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                </div>
                <h3 class="text-lg font-semibold text-[#1b1b1b] mb-2">Edit Profile</h3>
                <p class="text-gray-600 text-sm">Update your account information</p>
            </a>

            <div class="bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6">
                <div class="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl flex items-center justify-center mb-4">
                    <svg class="w-6 h-6 text-[#1b1b1b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                    </svg>
                </div>
                <h3 class="text-lg font-semibold text-[#1b1b1b] mb-2">Analytics</h3>
                <p class="text-gray-600 text-sm">Coming soon - Track your activity</p>
            </div>
        </div>

        <!-- Recent Activity -->
        <div class="bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 overflow-hidden shadow-xl rounded-2xl">
            <div class="p-6 border-b border-gray-700/50">
                <h3 class="text-lg font-semibold text-[#1b1b1b]">Recent Activity</h3>
            </div>
            <div class="p-6">
                <div class="text-center py-8">
                    <div class="w-16 h-16 bg-gray-700/50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg class="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    </div>
                    <p class="text-gray-600">No recent activity to show</p>
                    <p class="text-gray-600 text-sm mt-1">Start exploring the platform to see your activity here</p>
                </div>
            </div>
        </div>
    </div>
</div>
