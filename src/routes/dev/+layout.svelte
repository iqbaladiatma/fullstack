<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import '$lib/app.css';

	let { children } = $props();
	let scrolled = $state(false);
	let mobileMenuOpen = $state(false);

	function handleScroll() {
		scrolled = window.scrollY > 50;
	}

	onMount(() => {
		window.addEventListener('scroll', handleScroll);
		handleScroll();
		return () => window.removeEventListener('scroll', handleScroll);
	});

	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	const navLinks = [
		{ name: 'Beranda', href: '/dev', active: (path: string) => path === '/dev' },
		{ name: 'Layanan', href: '/dev/services', active: (path: string) => path.startsWith('/dev/services') },
		{ name: 'Tentang Kami', href: '/dev/about', active: (path: string) => path === '/dev/about' }
	];
</script>

<div class="antialiased bg-white font-inter">
	<!-- Modern Animated Navigation -->
	<nav
		id="navbar"
		class="fixed top-0 w-full z-[1000] transition-all duration-500 {scrolled
			? 'bg-white/90 backdrop-blur-xl shadow-lg h-16'
			: 'bg-transparent h-20'}"
	>
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
			<div class="flex justify-between items-center h-full">
				<!-- Animated Logo -->
				<div class="flex-shrink-0 group">
					<a href="/dev" class="flex items-center gap-3">
						<div class="relative">
							<!-- Logo Icon with Rotating Effect -->
							<div
								class="w-10 h-10 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300"
							>
								<svg class="w-6 h-6 text-[#1b1b1b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
									/>
								</svg>
							</div>
							<!-- Glow Effect -->
							<div
								class="absolute inset-0 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"
							></div>
						</div>
						<span
							class="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent group-hover:from-[#e11a21] group-hover:to-[#e11a21] transition-all duration-300"
						>
							DevServices
						</span>
					</a>
				</div>

				<!-- Desktop Navigation -->
				<div class="hidden md:block">
					<div class="flex items-center space-x-2">
						{#each navLinks as link}
							<a
								href={link.href}
								class="nav-link relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 group {link.active(
									page.url.pathname
								)
									? 'text-[#e11a21]'
									: 'text-gray-700 hover:text-gray-900'}"
							>
								<span class="relative z-10">{link.name}</span>
								{#if link.active(page.url.pathname)}
									<span class="absolute inset-0 bg-blue-50 rounded-xl"></span>
									<span
										class="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-gradient-to-r from-[#e11a21] to-[#e11a21]"
									></span>
								{:else}
									<span
										class="absolute inset-0 bg-gray-50 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300"
									></span>
								{/if}
							</a>
						{/each}

						<!-- CTA Button -->
						<a
							href="/dev/contact"
							class="relative ml-2 px-6 py-2.5 rounded-full text-sm font-semibold text-[#1b1b1b] bg-gradient-to-r from-[#e11a21] to-[#e11a21] hover:from-[#c8161d] hover:to-[#c8161d] transform hover:scale-105 hover:shadow-xl transition-all duration-300 overflow-hidden group"
						>
							<span class="relative z-10 flex items-center gap-2">
								Kontak
								<svg
									class="w-4 h-4 group-hover:translate-x-1 transition-transform"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M13 7l5 5m0 0l-5 5m5-5H6"
									/>
								</svg>
							</span>
							<span
								class="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 group-hover:animate-shine"
							></span>
						</a>
					</div>
				</div>

				<!-- Mobile Menu Button -->
				<div class="md:hidden">
					<button
						type="button"
						class="relative w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all duration-300"
						onclick={toggleMobileMenu}
					>
						<div class="hamburger-icon {mobileMenuOpen ? 'hamburger-active' : ''}">
							<span class="hamburger-line"></span>
							<span class="hamburger-line"></span>
							<span class="hamburger-line"></span>
						</div>
					</button>
				</div>
			</div>
		</div>

		<!-- Mobile Navigation -->
		<div
			id="mobile-menu"
			class="md:hidden overflow-hidden transition-all duration-500 {mobileMenuOpen
				? 'max-h-[500px] opacity-100'
				: 'max-h-0 opacity-0'}"
		>
			<div class="px-4 pt-4 pb-6 space-y-2 bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-xl">
				{#each navLinks as link}
					<a
						href={link.href}
						class="block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 {link.active(
							page.url.pathname
						)
							? 'bg-blue-50 text-[#e11a21]'
							: 'text-gray-700 hover:bg-gray-50'}"
						onclick={() => (mobileMenuOpen = false)}
					>
						<div class="flex items-center justify-between">
							<span>{link.name}</span>
							{#if link.active(page.url.pathname)}
								<svg class="w-5 h-5 text-[#e11a21]" fill="currentColor" viewBox="0 0 20 20">
									<path
										fill-rule="evenodd"
										d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
										clip-rule="evenodd"
									/>
								</svg>
							{/if}
						</div>
					</a>
				{/each}

				<a
					href="/dev/contact"
					class="block mt-4 px-4 py-3 rounded-xl text-base font-semibold text-[#1b1b1b] bg-gradient-to-r from-[#e11a21] to-[#e11a21] text-center hover:from-[#c8161d] hover:to-[#c8161d] transition-all duration-300"
					onclick={() => (mobileMenuOpen = false)}
				>
					Hubungi Kami
				</a>
			</div>
		</div>
	</nav>

	<!-- Main Content -->
	<main class="min-h-screen">
		{@render children()}
	</main>

	<!-- Footer -->
	<footer class="bg-gray-900 text-[#1b1b1b]">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
			<div class="grid grid-cols-1 md:grid-cols-4 gap-8">
				<div class="col-span-1 md:col-span-2">
					<h3
						class="text-2xl font-bold bg-gradient-to-r from-[#e11a21] to-emerald-400 bg-clip-text text-transparent mb-4"
					>
						DevServices
					</h3>
					<p class="text-gray-700 mb-4">
						Solusi teknologi terpercaya untuk kebutuhan bisnis Anda. Dari website development hingga
						server maintenance, kami siap membantu.
					</p>
					<div class="flex space-x-4">
						<!-- Social Icons -->
						<a href="#" class="text-gray-700 hover:text-[#1b1b1b] transition-colors">
							<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
								<path
									d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"
								/>
							</svg>
						</a>
						<!-- Add more social icons as needed -->
					</div>
				</div>

				<div>
					<h4 class="text-lg font-semibold mb-4">Menu</h4>
					<ul class="space-y-2">
						<li><a href="/dev" class="text-gray-700 hover:text-[#1b1b1b] transition-colors">Home</a></li>
						<li>
							<a href="/dev/services" class="text-gray-700 hover:text-[#1b1b1b] transition-colors"
								>Layanan</a
							>
						</li>
						<li>
							<a href="/dev/about" class="text-gray-700 hover:text-[#1b1b1b] transition-colors"
								>Tentang Kami</a
							>
						</li>
						<li>
							<a href="/dev/contact" class="text-gray-700 hover:text-[#1b1b1b] transition-colors"
								>Contact</a
							>
						</li>
					</ul>
				</div>

				<div>
					<h4 class="text-lg font-semibold mb-4">Contact</h4>
					<ul class="space-y-2 text-gray-700">
						<li>Email: hello@devservices.com</li>
						<li>WhatsApp: +62 xxx-xxxx-xxxx</li>
						<li>Telegram: @devservices</li>
					</ul>
				</div>
			</div>

			<div class="border-t border-gray-700 mt-8 pt-8 text-center text-gray-700">
				<p>&copy; {new Date().getFullYear()} DevServices. All rights reserved.</p>
			</div>
		</div>
	</footer>
</div>

<style>
	:global(.font-inter) {
		font-family: 'Inter', sans-serif;
	}

    :global(.font-poppins) {
        font-family: 'Poppins', sans-serif;
    }

	.hamburger-line {
		display: block;
		width: 20px;
		height: 2px;
		background: #374151;
		border-radius: 2px;
		transition: all 0.3s ease;
	}

	.hamburger-line:not(:last-child) {
		margin-bottom: 4px;
	}

	.hamburger-active .hamburger-line:nth-child(1) {
		transform: translateY(6px) rotate(45deg);
	}

	.hamburger-active .hamburger-line:nth-child(2) {
		opacity: 0;
	}

	.hamburger-active .hamburger-line:nth-child(3) {
		transform: translateY(-6px) rotate(-45deg);
	}

	@keyframes shine {
		0% {
			transform: translateX(-100%);
		}
		100% {
			transform: translateX(100%);
		}
	}

	.animate-shine {
		animation: shine 0.6s ease-in-out;
	}
</style>
