<script lang="ts">
	import { t } from '$lib/i18n';
	let { aboutData } = $props();
</script>

<section id="about" class="py-20 sm:py-32 bg-[var(--bg-main)] text-[var(--text-main)] relative overflow-hidden font-outfit transition-colors duration-300">
	<!-- Background Elements (Optimized) -->
	<div class="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#e11a21]/10 via-transparent to-transparent rounded-full pointer-events-none bg-parallax"></div>
	<div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#e11a21]/10 via-transparent to-transparent rounded-full pointer-events-none bg-parallax"></div>

	<div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<!-- Section Header -->
		<div class="text-center mb-16 sm:mb-24 reveal">
			<span class="text-[#e11a21] font-medium tracking-wider uppercase text-sm mb-3 block">{$t('about.discover')}</span>
			<h2 class="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-[var(--text-main)]">
				{$t('about.title_prefix')}<span class="text-transparent bg-clip-text bg-gradient-to-r from-[#e11a21] to-[#e11a21]">{$t('about.title_suffix')}</span>
			</h2>
			<div class="w-24 h-1.5 bg-gradient-to-r from-[#e11a21] to-[#e11a21] mx-auto rounded-full mb-8"></div>
			<p class="text-lg sm:text-xl text-[var(--text-muted)] max-w-3xl mx-auto leading-relaxed">
				{aboutData.subtitle || 'Passionate Full Stack Developer creating innovative digital solutions.'}
			</p>
		</div>

		<!-- Main Content -->
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
			
			<!-- Left: Bio Card -->
			<div class="relative group reveal">
				<div class="absolute -inset-1 bg-gradient-to-r from-[#e11a21] to-sky-600 rounded-[2rem] opacity-20 group-hover:opacity-40 blur transition duration-500"></div>
				<div class="relative h-full bg-[var(--bg-card)] rounded-[2rem] p-8 sm:p-10 border border-[var(--border-main)] shadow-2xl backdrop-blur-xl">
					<h3 class="text-2xl font-bold text-[var(--text-main)] mb-6 flex items-center gap-3">
						<span class="text-3xl">🚀</span> 
						{$t('about.who_am_i')}
					</h3>
					<div class="space-y-6 text-[var(--text-muted)] leading-relaxed text-lg font-light">
						{@html (aboutData.description || 'Halo! Saya Iqbal Muhammad Adiatma...').replace(/\n/g, '<br>')}
					</div>
					
					<div class="mt-8 pt-8 border-t border-black/5 flex flex-wrap gap-3">
						{#each ['Generative AI', 'FinTech', 'Web3 & Blockchain', 'Public Speaking', 'Tech Education'] as interest}
							<span class="px-4 py-2 bg-gray-100 border border-black/5 rounded-full text-sm font-medium text-sky-300 hover:bg-[#fecf3a]/10 transition-colors cursor-default btn-magnetic">
								{interest}
							</span>
						{/each}
					</div>
				</div>
			</div>

			<!-- Right: Stats & Features -->
			<div class="flex flex-col justify-center space-y-8">
				<div class="grid grid-cols-2 gap-6">
					<!-- Stat Card 1 -->
					<div class="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-main)] hover:border-[#e11a21]/50 transition-all duration-300 group hover:shadow-[0_0_20px_rgba(168,85,247,0.1)] reveal">
						<div class="text-4xl font-bold text-[var(--text-main)] mb-2 group-hover:text-[#e11a21] transition-colors">15+</div>
						<div class="text-[var(--text-muted)] text-sm uppercase tracking-wide">{$t('about.projects_completed')}</div>
					</div>

					<!-- Stat Card 2 -->
					<div class="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-main)] hover:border-[#e11a21]/50 transition-all duration-300 group hover:shadow-[0_0_20px_rgba(34,211,238,0.1)] reveal">
						<div class="text-4xl font-bold text-[var(--text-main)] mb-2 group-hover:text-[#e11a21] transition-colors">3+</div>
						<div class="text-[var(--text-muted)] text-sm uppercase tracking-wide">{$t('about.years_experience')}</div>
					</div>

					<!-- Stat Card 3 -->
					<div class="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-main)] hover:border-slate-500/50 transition-all duration-300 group hover:shadow-[0_0_20px_rgba(236,72,153,0.1)] reveal">
						<div class="text-4xl font-bold text-[var(--text-main)] mb-2 group-hover:text-gray-600 transition-colors">10+</div>
						<div class="text-[var(--text-muted)] text-sm uppercase tracking-wide">{$t('about.tech_stack_count')}</div>
					</div>

					<!-- Stat Card 4 -->
					<div class="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-main)] hover:border-emerald-500/50 transition-all duration-300 group hover:shadow-[0_0_20px_rgba(16,185,129,0.1)] reveal">
						<div class="text-4xl font-bold text-[var(--text-main)] mb-2 group-hover:text-emerald-400 transition-colors">100%</div>
						<div class="text-[var(--text-muted)] text-sm uppercase tracking-wide">{$t('about.satisfaction')}</div>
					</div>
				</div>

				<!-- Quote/Philosophy -->
				<div class="relative p-8 rounded-2xl bg-gradient-to-br from-[#e11a21]/10 to-[#e11a21]/10 border border-[var(--border-main)] overflow-hidden group reveal">
					<div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shine"></div>
					<div class="text-5xl text-[#e11a21]/20 absolute top-4 left-4 font-serif">"</div>
					<p class="text-xl text-[var(--text-muted)] italic text-center relative z-10 font-light">
						{$t('about.philosophy')}
					</p>
					<div class="text-5xl text-[#e11a21]/20 absolute bottom-0 right-4 font-serif leading-none">"</div>
				</div>
			</div>
		</div>
	</div>
</section>
