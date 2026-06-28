<script lang="ts">
	import { onMount } from 'svelte';
	import { theme, lang } from '$lib/stores/ui';
	import { t } from '$lib/i18n';

	let { user } = $props();

	let scrolled = $state(false);
	let expanded = $state(false);
	let mobileMenuOpen = $state(false);
	let profileDropdownOpen = $state(false);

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
		if (mobileMenuOpen) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}
	}
</script>

<!-- Mobile Controls Group -->
<div class="fixed top-6 right-6 z-[1002] flex items-center gap-2.5 md:hidden">
	<!-- Language Toggle Mobile -->
	<button
		onclick={() => lang.toggle()}
		class="w-12 h-12 text-[#1b1b1b] bg-white/10 backdrop-blur-xl border border-black/5 rounded-2xl flex items-center justify-center shadow-xl active:scale-90 text-xs font-bold"
	>
		{$lang === 'id' ? 'ID' : 'EN'}
	</button>

	<!-- Theme Toggle Mobile -->
	<button
		onclick={() => theme.toggle()}
		class="w-12 h-12 text-[#1b1b1b] bg-white/10 backdrop-blur-xl border border-black/5 rounded-2xl flex items-center justify-center shadow-xl active:scale-90"
		aria-label="Toggle theme"
	>
		{#if $theme === 'dark'}
			<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
			</svg>
		{:else}
			<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
			</svg>
		{/if}
	</button>

	<!-- Mobile Menu Button -->
	<button
		id="mobileMenuBtn"
		onclick={toggleMobileMenu}
		class="text-[#1b1b1b] rounded-2xl bg-white/10 backdrop-blur-xl border border-black/5 flex items-center justify-center w-14 h-14 shadow-2xl active:scale-90"
		aria-label="Toggle mobile menu"
	>
		<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
			{#if !mobileMenuOpen}
				<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H21"></path>
			{:else}
				<path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path>
			{/if}
		</svg>
	</button>
</div>

<!-- Desktop Navbar -->
<nav
	id="navbar"
	class="fixed top-6 left-1/2 -translate-x-1/2 z-[1000] transition-all duration-300 {scrolled
		? 'scale-90'
		: 'scale-100'} {!mobileMenuOpen ? 'block' : 'hidden'}"
>
	<div
		class="bg-[var(--bg-card)]/80 backdrop-blur-xl shadow-2xl border border-[var(--border-main)] rounded-full px-8 transition-all duration-300 {expanded
			? 'py-5'
			: 'py-4'}"
	>
		<div class="flex items-center gap-10">
			<!-- Logo -->
			<a href="/" class="flex items-center gap-3 whitespace-nowrap group">
				<div
					class="w-10 h-10 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform duration-500 shadow-lg shadow-[#e11a21]/20"
				>
					<span class="text-[#1b1b1b] font-bold text-sm">IW</span>
				</div>
				<span class="font-bold text-[var(--text-main)] text-xl tracking-tight group-hover:text-[#e11a21] transition-colors">Iqbal World</span>
			</a>

			<!-- Main Navigation -->
			<div class="hidden lg:flex items-center gap-1">
				<a href="/portfolio#home" class="px-4 py-2 rounded-full transition-all text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a]/10 font-medium text-sm">{$t('nav.home')}</a>
				<a href="/portfolio#about" class="px-4 py-2 rounded-full transition-all text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a]/10 font-medium text-sm">{$t('nav.about')}</a>
				<a href="/portfolio#skills" class="px-4 py-2 rounded-full transition-all text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a]/10 font-medium text-sm">{$t('nav.skills')}</a>
				<a href="/portfolio#work-experience" class="px-4 py-2 rounded-full transition-all text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a]/10 font-medium text-sm">{$t('nav.experience')}</a>
				<a href="/portfolio#portfolio" class="px-4 py-2 rounded-full transition-all text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a]/10 font-medium text-sm">{$t('nav.projects')}</a>
				<a href="/portfolio#certificates" class="px-4 py-2 rounded-full transition-all text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a]/10 font-medium text-sm">{$t('nav.certificates')}</a>
				<a href="/portfolio#contact" class="px-5 py-2 rounded-full transition-all bg-gradient-to-r from-[#e11a21] to-[#e11a21] text-[#1b1b1b] shadow-lg shadow-[#e11a21]/30 font-bold text-sm hover:scale-105 active:scale-95">{$t('nav.contact')}</a>
			</div>

			<!-- User Menu or Auth Buttons (HIDDEN - auth disabled) -->
			<!-- 
			<div class="hidden md:flex items-center gap-2">
				{#if user}
					... auth buttons ...
				{/if}
			</div>
			-->

			<!-- Theme & Language Toggles -->
			<div class="hidden md:flex items-center gap-2 border-l border-black/5 pl-6 ml-2">
				<!-- Language Toggle -->
				<button
					onclick={() => lang.toggle()}
					class="px-3 py-1.5 text-xs font-bold rounded-lg transition-all border border-black/5 hover:bg-[#fecf3a]/10 {$lang === 'id' ? 'text-[#e11a21]' : 'text-[#e11a21]'}"
				>
					{$lang === 'id' ? 'ID' : 'EN'}
				</button>

				<!-- Theme Toggle -->
				<button
					onclick={() => theme.toggle()}
					class="p-2.5 text-gray-600 hover:text-[#1b1b1b] rounded-xl transition-all hover:bg-[#fecf3a]/10 border border-gray-200"
					aria-label="Toggle theme"
				>
					{#if $theme === 'dark'}
						<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
						</svg>
					{:else}
						<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
						</svg>
					{/if}
				</button>

				<button
					onclick={() => (expanded = !expanded)}
					class="p-2 text-gray-600 hover:text-[#1b1b1b] rounded-full transition-all hover:bg-[#fecf3a]/10"
					aria-label="Expand navigation"
				>
					<svg
						class="w-5 h-5 transition-all duration-500 {expanded ? 'rotate-180' : 'rotate-0'}"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M19 9l-7 7-7-7"
						></path>
					</svg>
				</button>
			</div>
		</div>

		<!-- Expandable Links -->
		{#if expanded}
			<div class="mt-4 pt-4 border-t border-black/5 flex flex-wrap justify-center gap-2">
				<a
					href="/portfolio#home"
					class="px-4 py-2 text-sm text-gray-600 hover:text-[#1b1b1b] rounded-full hover:bg-[#fecf3a] highlight-yellow transition-colors"
					>{$t('nav.home')}</a
				>
				<a
					href="/portfolio#about"
					class="px-4 py-2 text-sm text-gray-600 hover:text-[#1b1b1b] rounded-full hover:bg-[#fecf3a] highlight-yellow transition-colors"
					>{$t('nav.about')}</a
				>
				<a
					href="/portfolio#skills"
					class="px-4 py-2 text-sm text-gray-600 hover:text-[#1b1b1b] rounded-full hover:bg-[#fecf3a] highlight-yellow transition-colors"
					>{$t('nav.skills')}</a
				>
				<a
					href="/portfolio#work-experience"
					class="px-4 py-2 text-sm text-gray-600 hover:text-[#1b1b1b] rounded-full hover:bg-[#fecf3a] highlight-yellow transition-colors"
					>{$t('nav.experience')}</a
				>
				<a
					href="/portfolio#portfolio"
					class="px-4 py-2 text-sm text-gray-600 hover:text-[#1b1b1b] rounded-full hover:bg-[#fecf3a] highlight-yellow transition-colors"
					>{$t('nav.projects')}</a
				>
				<a
					href="/portfolio#certificates"
					class="px-4 py-2 text-sm text-gray-600 hover:text-[#1b1b1b] rounded-full hover:bg-[#fecf3a] highlight-yellow transition-colors"
					>{$t('nav.certificates')}</a
				>
				<a
					href="/portfolio#contact"
					class="px-4 py-2 text-sm text-gray-600 hover:text-[#1b1b1b] rounded-full hover:bg-[#fecf3a] highlight-yellow transition-colors"
					>{$t('nav.contact')}</a
				>
			</div>
		{/if}
	</div>
</nav>

<!-- Mobile Menu Overlay -->
{#if mobileMenuOpen}
	<div class="fixed inset-0 z-[1001] flex justify-end">
		<button 
            type="button"
            class="absolute inset-0 bg-[#fbf8f0]/80 backdrop-blur-sm transition-opacity duration-500 w-full h-full border-none cursor-default" 
            onclick={toggleMobileMenu}
            aria-label="Close mobile menu"
        ></button>
		<div class="relative h-full w-full max-w-sm bg-white shadow-2xl p-8 overflow-y-auto border-l border-black/5">
			<div class="flex items-center justify-between mb-12 pb-6 border-b border-black/5">
				<div class="flex items-center gap-3">
					<div
						class="w-10 h-10 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-xl flex items-center justify-center shadow-lg shadow-[#e11a21]/20"
					>
						<span class="text-[#1b1b1b] font-bold text-sm">IW</span>
					</div>
					<span class="font-bold text-[#1b1b1b] text-xl">Iqbal World</span>
				</div>
				<button onclick={toggleMobileMenu} class="p-3 text-gray-600 hover:text-[#1b1b1b] hover:bg-[#fecf3a] highlight-yellow rounded-2xl transition-all" aria-label="Close menu">
					<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							d="M6 18L18 6M6 6l12 12"
						></path>
					</svg>
				</button>
			</div>

			<div class="space-y-10">
				<div>
					<h3 class="text-xs font-bold text-gray-600 uppercase tracking-[0.2em] mb-6">
						Main Navigation
					</h3>
					<div class="flex flex-col gap-3">
						<a
							href="/portfolio#home"
							onclick={toggleMobileMenu}
							class="py-4 px-6 text-lg font-medium text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a] highlight-yellow rounded-2xl transition-all border border-transparent hover:border-black/5"
							>Home</a
						>
						<a
							href="/portfolio#about"
							onclick={toggleMobileMenu}
							class="py-4 px-6 text-lg font-medium text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a] highlight-yellow rounded-2xl transition-all border border-transparent hover:border-black/5"
							>About Me</a
						>
						<a
							href="/portfolio#skills"
							onclick={toggleMobileMenu}
							class="py-4 px-6 text-lg font-medium text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a] highlight-yellow rounded-2xl transition-all border border-transparent hover:border-black/5"
							>Expertise</a
						>
						<a
							href="/portfolio#work-experience"
							onclick={toggleMobileMenu}
							class="py-4 px-6 text-lg font-medium text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a] highlight-yellow rounded-2xl transition-all border border-transparent hover:border-black/5"
							>Experience</a
						>
						<a
							href="/portfolio#portfolio"
							onclick={toggleMobileMenu}
							class="py-4 px-6 text-lg font-medium text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a] highlight-yellow rounded-2xl transition-all border border-transparent hover:border-black/5"
							>Projects</a
						>
						<a
							href="/portfolio#certificates"
							onclick={toggleMobileMenu}
							class="py-4 px-6 text-lg font-medium text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a] highlight-yellow rounded-2xl transition-all border border-transparent hover:border-black/5"
							>Certificates</a
						>
						<a
							href="/portfolio#contact"
							onclick={toggleMobileMenu}
							class="py-4 px-6 text-lg font-bold text-[#1b1b1b] bg-gradient-to-r from-[#e11a21] to-[#e11a21] rounded-2xl shadow-xl shadow-[#e11a21]/20 text-center mt-4"
							>{$t('nav.talk')}</a
						>

						<!-- Theme & Language Mobile -->
						<div class="grid grid-cols-2 gap-4 mt-6">
							<button
								onclick={() => lang.toggle()}
								class="py-4 rounded-2xl border border-black/5 bg-gray-100 text-gray-700 font-bold flex items-center justify-center gap-2"
							>
								<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5a7 7 0 001.246-10 7 7 0 00-12 5.92m14.754 4.08a7 7 0 01-11.246 0M3 19h12"></path></svg>
								{$lang === 'id' ? 'Bahasa Indonesia' : 'English'}
							</button>
							<button
								onclick={() => theme.toggle()}
								class="py-4 rounded-2xl border border-black/5 bg-gray-100 text-gray-700 font-bold flex items-center justify-center gap-2"
							>
								{#if $theme === 'dark'}
									<svg class="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
									Dark Mode
								{:else}
									<svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
									Light Mode
								{/if}
							</button>
						</div>
					</div>
				</div>

                <div class="pt-10">
                    <h3 class="text-xs font-bold text-gray-600 uppercase tracking-[0.2em] mb-6">
						Connect
					</h3>
                    <div class="flex gap-4">
                        <a href="https://github.com/iqbaladiatma" target="_blank" class="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 hover:text-[#1b1b1b] transition-all border border-gray-200" aria-label="GitHub">
                            <i class="fab fa-github text-xl"></i>
                        </a>
                        <a href="https://linkedin.com/in/iqbaladiatma" target="_blank" class="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 hover:text-[#1b1b1b] transition-all border border-gray-200" aria-label="LinkedIn">
                            <i class="fab fa-linkedin-in text-xl"></i>
                        </a>
                        <a href="https://instagram.com/iq_html" target="_blank" class="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 hover:text-[#1b1b1b] transition-all border border-gray-200" aria-label="Instagram">
                            <i class="fab fa-instagram text-xl"></i>
                        </a>
                    </div>
                </div>
			</div>
		</div>
	</div>
{/if}
