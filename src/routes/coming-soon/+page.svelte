<script lang="ts">
    import { page } from '$app/state';

    let moduleName = $derived(page.url.searchParams.get('module') || 'Feature');
</script>

<svelte:head>
    <title>{moduleName} - Coming Soon | Iqbal Adiatma Portfolio & Academy</title>
</svelte:head>

<div class="font-sans antialiased bg-gradient-to-br from-gray-900 via-gray-800 to-black min-h-screen text-[#1b1b1b]">
    <!-- Futuristic background elements -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-40 -right-40 w-80 h-80 bg-[#e11a21]/10 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-[#e11a21]/10 rounded-full blur-3xl"></div>
        <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#e11a21]/5 rounded-full blur-3xl"></div>
    </div>

    <div class="min-h-screen relative z-10 flex items-center justify-center">
        <div class="text-center max-w-2xl mx-auto px-4">
            <!-- Logo -->
            <div class="mb-8">
                <div class="w-16 h-16 bg-gradient-to-r from-[#e11a21] to-[#e11a21] rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span class="text-2xl font-bold text-[#1b1b1b]">IW</span>
                </div>
                <h1 class="text-4xl md:text-6xl font-bold bg-gradient-to-r from-[#e11a21] to-[#e11a21] bg-clip-text text-transparent">
                    IQBAL WORLD
                </h1>
            </div>

            <!-- Coming Soon Message -->
            <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 mb-8">
                <h2 class="text-3xl font-bold text-[#1b1b1b] mb-4">{moduleName} Module</h2>
                <p class="text-xl text-gray-700 mb-6">Coming Soon</p>
                <p class="text-gray-600 leading-relaxed">
                    The {moduleName} module is currently under development. We're working hard to bring you an amazing experience. 
                    Stay tuned for updates!
                </p>
            </div>

            <!-- Navigation -->
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/portfolio" 
                   class="inline-flex items-center justify-center px-6 py-3 bg-[#e11a21] hover:bg-[#e11a21] text-[#1b1b1b] font-semibold rounded-lg transition-colors">
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0l-4-4m4 4l-4 4"></path>
                    </svg>
                    View Portfolio
                </a>
                
                <a href="/dashboard" 
                   class="inline-flex items-center justify-center px-6 py-3 bg-gray-700 hover:bg-gray-600 text-[#1b1b1b] font-semibold rounded-lg transition-colors">
                    Dashboard
                </a>
            </div>
        </div>
    </div>
</div>
