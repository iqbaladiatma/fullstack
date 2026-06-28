<script lang="ts">
	import { theme, lang } from '$lib/stores/ui';
	import { t } from '$lib/i18n';

	let { user } = $props();

	let mobileMenuOpen = $state(false);

	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
		if (mobileMenuOpen) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}
	}
</script>

<!-- Mobile Header & Toggle -->
<div class="lg:hidden fixed top-0 left-0 w-full z-[1002] bg-[#fbf8f0]/80 backdrop-blur-xl border-b border-black/5 flex items-center justify-between px-6 py-4 shadow-lg shadow-black/50">
	<div class="flex items-center gap-3">
		<a href="/" class="flex items-center gap-3 group">
			<div class="w-10 h-10 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-full flex items-center justify-center p-[2px] shadow-lg shadow-[#e11a21]/20">
				<img src="/assets/ppku.png" alt="Iqbal Adiatma" class="w-full h-full object-cover rounded-full" />
			</div>
			<span class="font-bold text-[#1b1b1b] text-xl tracking-tight">Iqbal</span>
		</a>
	</div>

	<div class="flex items-center gap-3">
		<button onclick={toggleMobileMenu} class="text-[#1b1b1b] rounded-xl bg-gray-100 border border-black/5 flex items-center justify-center w-10 h-10 shadow-lg active:scale-90 transition-all">
			{#if !mobileMenuOpen}
				<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
			{:else}
				<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
			{/if}
		</button>
	</div>
</div>

<!-- Sidebar Container -->
<aside class="fixed top-0 left-0 h-full w-[280px] z-[1001] bg-white/95 backdrop-blur-3xl border-r border-black/5 transform transition-transform duration-500 lg:translate-x-0 flex flex-col shadow-2xl lg:shadow-none {mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}" style="will-change: transform;">
	<!-- Profile Section -->
	<div class="p-8 flex flex-col items-center border-b border-gray-200 relative overflow-hidden">
        <!-- Abstract glowing background -->
        <div class="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-[#e11a21]/20 via-[#e11a21]/10 to-transparent pointer-events-none"></div>

		<div class="relative group mb-5 mt-4">
			<div class="absolute -inset-1.5 bg-gradient-to-r from-[#e11a21] via-[#e11a21] to-[#fecf3a] rounded-full blur-md opacity-70 group-hover:opacity-100 transition duration-500 animate-pulse"></div>
			<img src="/assets/ppku.png" alt="Iqbal Adiatma" class="relative w-32 h-32 object-cover rounded-full border-[3px] border-[#1e293b] shadow-2xl transition-transform duration-500 group-hover:scale-105" />
		</div>
		<h2 class="text-2xl font-black text-[#e11a21] tracking-tight text-center">Iqbal Adiatma</h2>
		<div class="flex items-center gap-2 mt-2">
            <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]"></span>
            <p class="text-gray-600 text-xs font-semibold uppercase tracking-[0.15em]">Available</p>
        </div>
	</div>

	<!-- Navigation Section -->
	<nav class="flex-1 overflow-y-auto py-6 px-4 no-scrollbar relative z-10">
		<ul class="flex flex-col gap-1">
            <li class="px-3 pb-2 text-[10px] font-bold text-gray-600 uppercase tracking-widest">Menu</li>
			<li>
				<a href="/portfolio#home" onclick={() => mobileMenuOpen && toggleMobileMenu()} class="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a] highlight-yellow transition-all font-medium group">
					<svg class="w-5 h-5 group-hover:text-[#e11a21] group-hover:scale-110 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
					{$t('nav.home')}
				</a>
			</li>
			<li>
				<a href="/portfolio#about" onclick={() => mobileMenuOpen && toggleMobileMenu()} class="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a] highlight-yellow transition-all font-medium group">
					<svg class="w-5 h-5 group-hover:text-[#e11a21] group-hover:scale-110 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
					{$t('nav.about')}
				</a>
			</li>
			<li>
				<a href="/portfolio#skills" onclick={() => mobileMenuOpen && toggleMobileMenu()} class="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a] highlight-yellow transition-all font-medium group">
					<svg class="w-5 h-5 group-hover:text-[#e11a21] group-hover:scale-110 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
					{$t('nav.skills')}
				</a>
			</li>
			<li>
				<a href="/portfolio#work-experience" onclick={() => mobileMenuOpen && toggleMobileMenu()} class="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a] highlight-yellow transition-all font-medium group">
					<svg class="w-5 h-5 group-hover:text-[#e11a21] group-hover:scale-110 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
					{$t('nav.experience')}
				</a>
			</li>
			<li>
				<a href="/portfolio#portfolio" onclick={() => mobileMenuOpen && toggleMobileMenu()} class="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a] highlight-yellow transition-all font-medium group">
					<svg class="w-5 h-5 group-hover:text-[#e11a21] group-hover:scale-110 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
					{$t('nav.projects')}
				</a>
			</li>
			<li>
				<a href="/portfolio#certificates" onclick={() => mobileMenuOpen && toggleMobileMenu()} class="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-700 hover:text-[#1b1b1b] hover:bg-[#fecf3a] highlight-yellow transition-all font-medium group">
					<svg class="w-5 h-5 group-hover:text-[#e11a21] group-hover:scale-110 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>
					{$t('nav.certificates')}
				</a>
			</li>
			<li class="mt-4">
				<a href="/portfolio#contact" onclick={() => mobileMenuOpen && toggleMobileMenu()} class="flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl bg-gradient-to-r from-[#e11a21] to-[#e11a21] text-[#1b1b1b] font-bold shadow-lg shadow-[#e11a21]/20 hover:shadow-[#e11a21]/40 hover:scale-[1.02] transition-all group overflow-hidden relative">
                    <span class="absolute inset-0 bg-gray-200 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
					<svg class="w-5 h-5 relative z-10 -rotate-12 group-hover:rotate-0 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
					<span class="relative z-10 tracking-wide uppercase text-sm">{$t('nav.contact')}</span>
				</a>
			</li>
		</ul>
	</nav>

	<!-- Footer / Utilities Section -->
	<div class="p-6 border-t border-gray-200 bg-white/[0.02]">
		<div class="flex justify-center gap-4 mb-6">
			<a href="https://github.com/iqbaladiatma" target="_blank" aria-label="GitHub Profile" class="w-10 h-10 bg-gray-100 hover:bg-[#fecf3a]/10 rounded-full flex items-center justify-center text-gray-600 hover:text-[#1b1b1b] transition-all border border-gray-200 hover:border-black/10 hover:-translate-y-1">
				<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.699-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z"></path></svg>
			</a>
			<a href="https://linkedin.com/in/iqbaladiatma" target="_blank" aria-label="LinkedIn Profile" class="w-10 h-10 bg-gray-100 hover:bg-[#0a66c2]/80 rounded-full flex items-center justify-center text-gray-600 hover:text-[#1b1b1b] transition-all border border-gray-200 hover:border-transparent hover:-translate-y-1">
				<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path></svg>
			</a>
			<a href="https://instagram.com/iq_html" target="_blank" aria-label="Instagram Profile" class="w-10 h-10 bg-gray-100 hover:bg-[#E1306C]/80 rounded-full flex items-center justify-center text-gray-600 hover:text-[#1b1b1b] transition-all border border-gray-200 hover:border-transparent hover:-translate-y-1">
				<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"></path></svg>
			</a>
		</div>

		<!-- Theme & Lang Toggles -->
		<div class="grid grid-cols-2 gap-3">
			<button onclick={() => lang.toggle()} class="py-2.5 rounded-xl border border-black/5 bg-gray-200 text-gray-600 hover:text-[#1b1b1b] hover:bg-[#fecf3a]/10 font-bold flex items-center justify-center transition-all text-xs group">
				<span class="group-hover:scale-110 transition-transform">{$lang === 'id' ? 'ID' : 'ENG'}</span>
			</button>
			<button onclick={() => theme.toggle()} class="py-2.5 rounded-xl border border-black/5 bg-gray-200 text-gray-600 hover:text-[#1b1b1b] hover:bg-[#fecf3a]/10 font-bold flex items-center justify-center transition-all group">
				{#if $theme === 'dark'}
					<svg class="w-4 h-4 group-hover:rotate-12 group-hover:text-yellow-400 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
				{:else}
					<svg class="w-4 h-4 group-hover:-rotate-12 group-hover:text-[#e11a21] transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
				{/if}
			</button>
		</div>
	</div>
</aside>

<!-- Overlay for Mobile Menu -->
{#if mobileMenuOpen}
    <button type="button" aria-label="Close mobile menu" class="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[1000] cursor-default border-none w-full h-full" onclick={toggleMobileMenu}></button>
{/if}

<style>
	/* Custom scrollbar for sidebar */
	.no-scrollbar::-webkit-scrollbar {
		width: 4px;
	}
	.no-scrollbar::-webkit-scrollbar-track {
		background: transparent;
	}
	.no-scrollbar::-webkit-scrollbar-thumb {
		background: rgba(255, 255, 255, 0.1);
		border-radius: 4px;
	}
	.no-scrollbar::-webkit-scrollbar-thumb:hover {
		background: rgba(255, 255, 255, 0.2);
	}
</style>
