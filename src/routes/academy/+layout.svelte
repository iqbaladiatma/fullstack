<script lang="ts">
	import { page } from '$app/state';
	import '$lib/app.css';

	let { children } = $props();
	let sidebarOpen = $state(false);

	function toggleSidebar() {
		sidebarOpen = !sidebarOpen;
	}

	const navLinks = [
		{ name: 'All Courses', href: '/academy', icon: 'book', active: (path: string) => path === '/academy' },
		{
			name: 'My Dashboard',
			href: '/academy/my-dashboard',
			icon: 'dashboard',
			active: (path: string) => path === '/academy/my-dashboard'
		}
	];

	const otherModules = [
		{ name: 'Portfolio', href: '/portfolio', icon: 'portfolio', color: 'blue' },
		{ name: 'Store', href: '/store', icon: 'store', color: 'blue' },
		{ name: 'Dev Services', href: '/dev', icon: 'code', color: 'emerald' }
	];
</script>

<div class="font-sans antialiased bg-gray-50 min-h-screen text-gray-900 overflow-hidden relative selection:bg-green-500 selection:text-[#1b1b1b]">
	<!-- Dynamic Background Elements -->
	<div class="fixed inset-0 overflow-hidden pointer-events-none z-0">
		<!-- Gradient Orbs -->
		<div class="absolute -top-[20%] -right-[10%] w-[800px] h-[800px] bg-green-200/30 rounded-full blur-3xl animate-pulse"></div>
		<div class="absolute top-[40%] -left-[10%] w-[600px] h-[600px] bg-emerald-100/40 rounded-full blur-3xl animate-pulse" style="animation-delay: 2s;"></div>
		<div class="absolute bottom-[-20%] right-[20%] w-[500px] h-[500px] bg-teal-100/40 rounded-full blur-3xl animate-pulse" style="animation-delay: 4s;"></div>
		
		<!-- Floating Geometric Elements -->
		<div class="absolute top-20 left-20 w-12 h-12 border-4 border-green-200/50 rounded-lg animate-float opacity-50" style="animation-duration: 6s;"></div>
		<div class="absolute top-40 right-40 w-8 h-8 bg-emerald-300/20 rounded-full animate-float opacity-60" style="animation-duration: 8s; animation-delay: 1s;"></div>
		<div class="absolute bottom-40 left-1/3 w-16 h-16 border-2 border-green-300/30 rounded-full animate-float opacity-40" style="animation-duration: 7s; animation-delay: 2s;"></div>
	</div>

	<div class="min-h-screen relative z-10 flex">
		<!-- Mobile Overlay -->
		{#if sidebarOpen}
			<button
				class="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 w-full h-full cursor-default"
				onclick={() => (sidebarOpen = false)}
				aria-label="Close sidebar"
			></button>
		{/if}

		<!-- Sidebar -->
		<aside
			class="fixed lg:static inset-y-0 left-0 z-50 w-72 bg-white/80 backdrop-blur-xl border-r border-black/10 shadow-2xl flex-shrink-0 transition-transform duration-300 lg:translate-x-0 {sidebarOpen
				? 'translate-x-0'
				: '-translate-x-full'}"
		>
			<div class="flex flex-col h-full relative overflow-hidden">
				<!-- Decorative heavy blur for sidebar bg -->
				<div class="absolute inset-0 bg-gradient-to-b from-white/90 to-white/70 pointer-events-none -z-10"></div>

				<!-- Sidebar Header -->
				<div class="flex items-center justify-between h-20 px-6 border-b border-gray-100/50">
					<a href="/academy" class="flex items-center space-x-3 group">
						<div class="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30 transform group-hover:scale-110 transition-transform duration-300">
							<span class="text-lg font-black text-[#1b1b1b]">A</span>
						</div>
						<span class="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700">Academy</span>
					</a>
					<button class="lg:hidden text-gray-600 hover:text-green-600 transition-colors" onclick={() => (sidebarOpen = false)} aria-label="Close sidebar">
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
						</svg>
					</button>
				</div>

				<!-- Sidebar Navigation -->
				<nav class="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
					<p class="px-4 text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">Menu</p>
					{#each navLinks as link (link.href)}
						<a
							href={link.href}
							class="flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-300 {link.active(
								page.url.pathname
							)
								? 'text-green-700 bg-green-50/80 shadow-sm border border-green-100'
								: 'text-gray-600 hover:text-green-600 hover:bg-green-50/50 hover:translate-x-1'}"
						>
							{#if link.icon === 'book'}
								<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
								</svg>
							{:else if link.icon === 'dashboard'}
								<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
								</svg>
							{/if}
							<span class="font-semibold">{link.name}</span>
						</a>
					{/each}

					<div class="pt-6 mt-6 border-t border-gray-100">
						<p class="px-4 text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
							Other Modules
						</p>
						{#each otherModules as module (module.href)}
							<a
								href={module.href}
								class="flex items-center space-x-3 px-4 py-3.5 rounded-xl text-gray-600 hover:text-gray-900 transition-all duration-300 group"
							>
								<div class="w-8 h-8 rounded-lg flex items-center justify-center bg-{module.color}-50 text-{module.color}-500 group-hover:bg-{module.color}-100 transition-colors">
									{#if module.icon === 'portfolio'}
										<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
										</svg>
									{:else if module.icon === 'store'}
										<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M8 11v6a2 2 0 002 2h4a2 2 0 002-2v-6M8 11h8" />
										</svg>
									{:else if module.icon === 'code'}
										<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
										</svg>
									{/if}
								</div>
								<span class="font-medium group-hover:translate-x-1 transition-transform duration-200">{module.name}</span>
							</a>
						{/each}
					</div>
				</nav>

				<!-- Sidebar Footer -->
				<div class="p-6 border-t border-gray-100 bg-gray-50/50 backdrop-blur-sm">
					<div class="space-y-3">
						<a
							href="/login"
							class="flex items-center justify-center w-full px-4 py-2.5 text-sm text-gray-700 hover:text-gray-900 border border-gray-200 rounded-xl hover:bg-[#fecf3a] hover:shadow-sm transition-all duration-300 font-semibold"
						>
							Login
						</a>
						<a
							href="/register"
							class="flex items-center justify-center w-full px-4 py-2.5 text-sm text-[#1b1b1b] bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl hover:shadow-lg hover:shadow-green-500/30 transition-all duration-300 font-bold hover:-translate-y-0.5"
						>
							Register
						</a>
					</div>
				</div>
			</div>
		</aside>

		<!-- Main Content Area -->
		<div class="flex-1 flex flex-col min-w-0 transition-all duration-300">
			<!-- Top Bar -->
			<header
				class="sticky top-0 z-30 bg-white/70 backdrop-blur-xl border-b border-black/10 h-20 flex items-center justify-between px-6 lg:px-8 shadow-sm"
			>
				<div class="flex items-center space-x-4">
					<button
						onclick={toggleSidebar}
						class="lg:hidden text-gray-600 hover:text-green-600 p-2 rounded-xl hover:bg-green-50 transition-colors duration-150"
						aria-label="Toggle sidebar"
					>
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
						</svg>
					</button>

					<div class="flex items-center space-x-4 lg:hidden">
						<div class="w-8 h-8 bg-gradient-to-br from-green-600 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/20">
							<span class="text-sm font-black text-[#1b1b1b]">A</span>
						</div>
						<h1 class="text-lg font-black text-gray-900">Academy</h1>
					</div>
					
					<!-- Desktop Title/Breadcrumbs -->
					<div class="hidden lg:block">
						<h1 class="text-2xl font-bold text-gray-900">
							{#if page.url.pathname === '/academy'}
								Course Catalog
							{:else if page.url.pathname === '/academy/my-dashboard'}
								My Dashboard
							{:else}
								Academy
							{/if}
						</h1>
						<p class="text-sm text-gray-600 font-medium mt-0.5">Welcome back to your learning journey</p>
					</div>
				</div>

				<div class="flex items-center space-x-4">
					<div class="hidden md:flex items-center space-x-2 bg-gray-100/50 p-1 rounded-xl">
						<button class="p-2 text-gray-600 hover:text-gray-600 hover:bg-[#fecf3a] rounded-lg transition-all shadow-sm">
							<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
							</svg>
						</button>
						<button class="p-2 text-gray-600 hover:text-gray-600 hover:bg-[#fecf3a] rounded-lg transition-all shadow-sm">
							<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
							</svg>
						</button>
					</div>

					<div class="h-8 w-px bg-gray-200 hidden md:block"></div>

					<a
						href="/login"
						class="hidden md:flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:text-green-700 border border-transparent hover:bg-green-50 rounded-xl transition-all duration-300 font-semibold"
					>
						<span>Sign In</span>
					</a>
					<a
						href="/register"
						class="px-5 py-2.5 text-sm text-[#1b1b1b] bg-gray-900 hover:bg-black rounded-xl hover:shadow-lg transition-all duration-300 font-bold transform hover:-translate-y-0.5"
					>
						Get Started
					</a>
				</div>
			</header>

			<!-- Page Content -->
			<main class="flex-1 overflow-auto relative z-0 scroll-smooth">
				{@render children()}
			</main>
		</div>
	</div>
</div>
