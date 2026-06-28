<script lang="ts">
    import { page } from '$app/state';
</script>

<svelte:head>
    <title>Iqbal Adiatma Portfolio & Academy - Full Stack Developer & Web3 Enthusiast</title>
    <meta name="description" content="Welcome to Iqbal Adiatma Portfolio & Academy - A modern full-stack development platform featuring cutting-edge web technologies and Web3 integration.">
</svelte:head>

<div class="font-sans antialiased bg-gray-50 min-h-screen text-gray-900 relative overflow-x-hidden">
    <!-- Light background elements -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-40 -right-40 w-80 h-80 bg-[#e11a21]/5 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-[#e11a21]/5 rounded-full blur-3xl"></div>
        <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#e11a21]/3 rounded-full blur-3xl"></div>
    </div>

    <!-- Main Content -->
    <main class="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20">
        <!-- Hero Section -->
        <div class="text-center max-w-4xl mx-auto">
            <h1 class="text-5xl md:text-7xl font-bold mb-6">
                Welcome to
                <span class="bg-gradient-to-r from-[#e11a21] via-[#e11a21] to-[#e11a21] bg-clip-text text-transparent">
                    IQBAL WORLD
                </span>
            </h1>
            
            <p class="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
                A modern full-stack development platform featuring cutting-edge web technologies, 
                <span class="text-[#e11a21]">Web3 integration</span>, and innovative solutions for the digital future.
            </p>

            <!-- Feature Cards -->
            <div class="grid md:grid-cols-3 gap-6 mb-12 mt-16">
                <div class="bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 hover:bg-[#fecf3a] transition-all duration-300 shadow-sm hover:shadow-md">
                    <div class="w-12 h-12 bg-gradient-to-r from-[#e11a21] to-[#e11a21] rounded-xl flex items-center justify-center mb-4 mx-auto">
                        <svg class="w-6 h-6 text-[#1b1b1b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                        </svg>
                    </div>
                    <h3 class="text-lg font-semibold mb-2 text-gray-900">Full-Stack Development</h3>
                    <p class="text-gray-600 text-sm">Modern web applications built with Laravel, React, and cutting-edge technologies.</p>
                </div>

                <div class="bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 hover:bg-[#fecf3a] transition-all duration-300 shadow-sm hover:shadow-md">
                    <div class="w-12 h-12 bg-gradient-to-r from-[#e11a21] to-[#fecf3a] rounded-xl flex items-center justify-center mb-4 mx-auto">
                        <svg class="w-6 h-6 text-[#1b1b1b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                        </svg>
                    </div>
                    <h3 class="text-lg font-semibold mb-2 text-gray-900">Web3 Integration</h3>
                    <p class="text-gray-600 text-sm">Blockchain technology integration with smart contracts and decentralized solutions.</p>
                </div>

                <div class="bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 hover:bg-[#fecf3a] transition-all duration-300 shadow-sm hover:shadow-md">
                    <div class="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl flex items-center justify-center mb-4 mx-auto">
                        <svg class="w-6 h-6 text-[#1b1b1b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    </div>
                    <h3 class="text-lg font-semibold mb-2 text-gray-900">Secure & Scalable</h3>
                    <p class="text-gray-600 text-sm">Enterprise-grade security with scalable architecture for growing businesses.</p>
                </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href="/academy" 
                   class="px-8 py-4 bg-gradient-to-r from-[#e11a21] to-[#e11a21] hover:from-[#c8161d] hover:to-[#c8161d] text-[#1b1b1b] rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg shadow-[#e11a21]/25 hover:shadow-[#e11a21]/40 transform hover:scale-105">
                    Explore Academy
                </a>
                <a href="/portfolio" 
                   class="px-8 py-4 border border-gray-300 hover:border-gray-400 rounded-xl font-semibold text-lg transition-all duration-300 hover:bg-gray-100 text-gray-700 hover:text-gray-900">
                    View Portfolio
                </a>
            </div>
        </div>

        <!-- Tech Stack -->
        <div class="mt-20 text-center">
            <p class="text-gray-600 mb-8">Built with modern technologies</p>
            <div class="flex flex-wrap justify-center items-center gap-8 opacity-70">
                <div class="flex items-center space-x-2">
                    <span class="text-red-600 font-semibold">Laravel</span>
                </div>
                <div class="flex items-center space-x-2">
                    <span class="text-[#e11a21] font-semibold">React</span>
                </div>
                <div class="flex items-center space-x-2">
                    <span class="text-green-600 font-semibold">Node.js</span>
                </div>
                <div class="flex items-center space-x-2">
                    <span class="text-[#e11a21] font-semibold">Web3</span>
                </div>
                <div class="flex items-center space-x-2">
                    <span class="text-sky-600 font-semibold">Tailwind CSS</span>
                </div>
            </div>
        </div>
    </main>

    <!-- Footer -->
    <footer class="relative z-10 border-t border-gray-200 bg-[#fbf8f0] backdrop-blur-sm">
        <div class="max-w-6xl mx-auto px-6 py-10">
            <!-- Footer Top -->
            <div class="grid md:grid-cols-3 gap-8 mb-8">
                <!-- Brand -->
                <div>
                    <div class="flex items-center gap-2 mb-3">
                        <div class="w-8 h-8 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-full flex items-center justify-center">
                            <span class="text-[#1b1b1b] font-bold text-sm">IW</span>
                        </div>
                        <span class="font-semibold text-gray-800 text-lg">Iqbal World</span>
                    </div>
                    <p class="text-gray-600 text-sm leading-relaxed">
                        A modern full-stack development platform featuring cutting-edge web technologies and Web3 integration.
                    </p>
                </div>

                <!-- Quick Links -->
                <div>
                    <h3 class="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">Quick Links</h3>
                    <div class="space-y-2">
                        <a href="/about" class="block text-gray-600 hover:text-gray-800 text-sm transition-colors">About Us</a>
                        <a href="/portfolio" class="block text-gray-600 hover:text-gray-800 text-sm transition-colors">Portfolio</a>
                        <a href="/academy" class="block text-gray-600 hover:text-gray-800 text-sm transition-colors">Academy</a>
                        <a href="/contact" class="block text-gray-600 hover:text-gray-800 text-sm transition-colors">Contact Us</a>
                    </div>
                </div>

                <!-- Legal -->
                <div>
                    <h3 class="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">Legal</h3>
                    <div class="space-y-2">
                        <a href="/privacy-policy" class="block text-gray-600 hover:text-gray-800 text-sm transition-colors">Privacy Policy</a>
                        <a href="/terms-of-service" class="block text-gray-600 hover:text-gray-800 text-sm transition-colors">Terms of Service</a>
                        <a href="/disclaimer" class="block text-gray-600 hover:text-gray-800 text-sm transition-colors">Disclaimer</a>
                    </div>
                </div>
            </div>

            <!-- Footer Bottom -->
            <div class="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <p class="text-gray-600 text-sm">
                    © {new Date().getFullYear()} Iqbal World. Built with ❤️ using modern web technologies.
                </p>
                <div class="flex items-center gap-4">
                    <a href="https://github.com/iqbaladiatma" target="_blank" rel="noopener noreferrer" class="text-gray-600 hover:text-gray-700 transition-colors" aria-label="GitHub">
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path></svg>
                    </a>
                    <a href="https://linkedin.com/in/iqbaladiatma" target="_blank" rel="noopener noreferrer" class="text-gray-600 hover:text-[#e11a21] transition-colors" aria-label="LinkedIn">
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path></svg>
                    </a>
                    <a href="https://instagram.com/iqbaladiatma" target="_blank" rel="noopener noreferrer" class="text-gray-600 hover:text-gray-500 transition-colors" aria-label="Instagram">
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
                    </a>
                </div>
            </div>
        </div>
    </footer>
</div>
