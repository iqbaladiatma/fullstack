<script lang="ts">
	import { page } from '$app/stores';
	let { children, data } = $props();
	const { user } = data;

	const menuItems = [
		{ label: 'Dashboard', href: '/admin', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
		{ label: 'Courses', href: '/admin/courses', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
		{ label: 'Users', href: '/admin/users', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
		{ label: 'Projects', href: '/admin/projects', icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' },
	];
</script>

<div class="min-h-screen bg-gray-100 font-sans flex">
	<!-- Sidebar -->
	<aside class="w-64 bg-gray-900 text-[#1b1b1b] flex-shrink-0 hidden md:flex flex-col">
		<div class="p-6 border-b border-gray-800">
			<div class="flex items-center gap-3">
				<div class="w-8 h-8 bg-[#e11a21] rounded-lg flex items-center justify-center font-bold">A</div>
				<span class="text-xl font-bold tracking-wide">Admin Panel</span>
			</div>
		</div>

		<nav class="flex-1 p-4 space-y-1 overflow-y-auto">
			{#each menuItems as item}
				<a
					href={item.href}
					class="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors {$page.url.pathname === item.href ? 'bg-[#e11a21] text-[#1b1b1b] shadow-lg shadow-blue-900/50' : 'text-gray-600 hover:bg-gray-800 hover:text-[#1b1b1b]'}"
				>
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={item.icon} />
					</svg>
					<span class="font-medium">{item.label}</span>
				</a>
			{/each}
		</nav>

		<div class="p-4 border-t border-gray-800">
			<div class="flex items-center gap-3 px-4 py-3">
				<div class="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-sm font-bold">
					{user.name.charAt(0).toUpperCase()}
				</div>
				<div class="flex-1 min-w-0">
					<p class="text-sm font-medium text-[#1b1b1b] truncate">{user.name}</p>
					<p class="text-xs text-gray-600 truncate">{user.email}</p>
				</div>
			</div>
			<a href="/" class="block mt-2 text-center py-2 text-xs text-gray-600 hover:text-[#1b1b1b] transition-colors">
				&larr; Back to Website
			</a>
		</div>
	</aside>

	<!-- Mobile Header -->
	<div class="md:hidden fixed top-0 left-0 right-0 bg-gray-900 text-[#1b1b1b] z-50 px-4 py-3 flex items-center justify-between">
		<span class="font-bold">Admin Panel</span>
		<button class="p-2">
			<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
		</button>
	</div>

	<!-- Main Content -->
	<main class="flex-1 overflow-y-auto p-4 md:p-8 pt-16 md:pt-8">
		{@render children()}
	</main>
</div>
