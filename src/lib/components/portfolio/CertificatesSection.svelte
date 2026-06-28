<script lang="ts">
	import { t } from '$lib/i18n';
	let { certificates } = $props();
</script>

<section id="certificates" class="py-20 sm:py-32 bg-[var(--bg-main)] text-[var(--text-main)] relative overflow-hidden font-outfit transition-colors duration-300">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
		<!-- Header -->
		<div class="text-center mb-16 sm:mb-24 reveal">
			<span class="text-[#e11a21] font-medium tracking-wider uppercase text-sm mb-3 block">Achievements</span>
			<h2 class="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-[var(--text-main)]">
				Licenses & <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#e11a21] to-[#e11a21]">Certifications</span>
			</h2>
			<div class="w-24 h-1.5 bg-gradient-to-r from-[#e11a21] to-[#e11a21] mx-auto rounded-full mb-8"></div>
		</div>

		<!-- Certificates Grid -->
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			{#each certificates as certificate}
				<div class="group relative bg-[var(--bg-card)] rounded-3xl overflow-hidden border border-[var(--border-main)] hover:border-[#e11a21]/30 transition-all duration-500 hover:-translate-y-1 shadow-xl hover:shadow-[#e11a21]/10 reveal">
					<!-- Image/Thumbnail -->
					<div class="aspect-[4/3] overflow-hidden relative bg-gray-800">
						{#if certificate.image_url}
							<img
								src={certificate.image_url}
								alt={certificate.title}
								class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
							/>
						{:else}
							<div class="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900 group-hover:from-gray-800 group-hover:to-sky-900/20 transition-colors">
								<svg class="w-16 h-16 text-gray-600 group-hover:text-[#e11a21] transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
							</div>
						{/if}
						
						<!-- Overlay Gradient -->
						<div class="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] via-transparent to-transparent"></div>
					</div>

					<!-- Content -->
					<div class="p-6 relative text-left">
						<div class="absolute -top-10 right-6 w-12 h-12 bg-[var(--bg-card)] rounded-xl border border-[var(--border-main)] flex items-center justify-center group-hover:border-[#e11a21]/50 transition-all duration-300">
							<svg class="w-6 h-6 text-gray-600 group-hover:text-[#e11a21] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
						</div>

						<h3 class="text-xl font-bold text-[var(--text-main)] mb-2 leading-tight group-hover:text-[#e11a21] transition-colors pr-12">
							{certificate.title}
						</h3>
						
						<p class="text-sm text-[#e11a21] font-medium mb-4 uppercase tracking-wide">
							{certificate.issuer}
						</p>

						<p class="text-[var(--text-muted)] text-sm mb-6 line-clamp-3 leading-relaxed">
							{certificate.description}
						</p>

						<div class="flex items-center justify-between border-t border-[var(--border-main)] pt-4">
							<span class="text-xs text-[var(--text-muted)]">
								Issued: <span class="text-[var(--text-main)] opacity-70">{new Date(certificate.issued_date).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}</span>
							</span>
							
							{#if certificate.credential_url && certificate.credential_url !== '#'}
								<a href={certificate.credential_url} target="_blank" class="text-xs font-bold text-[var(--text-main)] bg-[var(--bg-main)] px-3 py-1.5 rounded-lg border border-[var(--border-main)] hover:bg-[#e11a21] hover:text-[#e11a21]lack transition-all">
									Verify
								</a>
							{/if}
						</div>
					</div>
				</div>
			{:else}
				<div class="col-span-full text-center py-20 bg-[var(--bg-card)]/30 rounded-3xl border border-[var(--border-main)] border-dashed">
					<h3 class="text-xl text-[var(--text-muted)]">No certificates yet.</h3>
				</div>
			{/each}
		</div>
	</div>
</section>
