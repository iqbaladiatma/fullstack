<script lang="ts">
	import { t } from '$lib/i18n';
	let { experiences } = $props();

	const colors = [
		['from-[#e11a21]', 'to-[#e11a21]', 'bg-[#e11a21]/10', 'sky', 'shadow-[#e11a21]/10'],
		['from-[#e11a21]', 'to-[#fecf3a]', 'bg-[#e11a21]/10', 'blue', 'shadow-[#e11a21]/10'],
		['from-amber-400', 'to-orange-500', 'bg-amber-500/10', 'amber', 'shadow-amber-500/10'],
		['from-emerald-400', 'to-teal-500', 'bg-emerald-500/10', 'emerald', 'shadow-emerald-500/10']
	];

	// Split description into bullet points if it contains newlines or specific markers
	function formatDescription(desc: string) {
		return desc.split('\n').filter((line) => line.trim().length > 0);
	}
</script>

<section
	id="work-experience"
	class="py-20 md:py-32 bg-[var(--bg-main)] text-[var(--text-main)] relative overflow-hidden font-outfit transition-colors duration-300"
>
	<!-- Abstract Background Shapes (Optimized) -->
	<div class="absolute inset-0 pointer-events-none">
		<div
			class="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#e11a21]/15 via-transparent to-transparent rounded-full"
		></div>
		<div
			class="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-sky-900/15 via-transparent to-transparent rounded-full"
		></div>
	</div>

	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
		<!-- Header -->
		<div class="text-center mb-20 md:mb-32">
			<div class="reveal">
				<span class="text-[#e11a21] font-medium tracking-wider uppercase text-sm mb-3 block"
					>Career Path</span
				>
				<h2 class="text-4xl md:text-5xl font-bold mb-6 text-[var(--text-main)]">
					Professional <span
						class="text-transparent bg-clip-text bg-gradient-to-r from-[#e11a21] to-[#e11a21]"
						>Journey</span
					>
				</h2>
				<div class="w-32 h-1.5 bg-gradient-to-r from-[#e11a21] to-sky-600 mx-auto rounded-full"></div>
			</div>
		</div>

		<!-- Timeline Container -->
		<div class="relative">
			<!-- Central Line (Desktop) -->
			<div
				class="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#e11a21]/50 via-[#e11a21]/50 to-transparent hidden md:block"
			></div>

			<div class="space-y-16 md:space-y-24">
				{#each experiences as experience, index}
					{@const color = colors[index % colors.length]}
					{@const isLeft = index % 2 === 0}
					{@const technologies = typeof experience.technologies === 'string' ? JSON.parse(experience.technologies) : (experience.technologies || [])}

					<div class="relative flex items-start md:items-center group">
						<!-- Timeline Dot (Desktop) -->
						<div
							class="absolute left-1/2 -translate-x-1/2 w-12 h-12 hidden md:flex items-center justify-center z-20"
						>
							<div
								class="w-4 h-4 bg-[var(--bg-main)] border-2 border-[var(--text-main)] rounded-full group-hover:scale-150 group-hover:bg-[#e11a21] group-hover:border-[#e11a21] transition-all duration-300"
							></div>
							<div
								class="absolute w-full h-full bg-[#e11a21]/20 rounded-full animate-ping opacity-0 group-hover:opacity-100"
							></div>
						</div>

						<div
							class="w-full flex flex-col {isLeft
								? 'md:flex-row'
								: 'md:flex-row-reverse'} items-center gap-8 md:gap-0"
						>
							<!-- Content Side -->
							<div class="w-full md:w-[45%] {isLeft ? 'reveal-left' : 'reveal-right'}">
								<div
									class="relative bg-[var(--bg-card)]/80 backdrop-blur-xl rounded-2xl p-8 border border-[var(--border-main)] hover:border-{color[3]?.split('-')[1] || 'blue'}-500/50 transition-all duration-500 hover:-translate-y-1 shadow-2xl group-hover:shadow-{color[4]?.split('-')[1] || 'blue'}-500/10"
								>
									<!-- Glow Effect -->
									<div
										class="absolute -inset-0.5 bg-gradient-to-r {color[0]} {color[1]} rounded-2xl opacity-0 group-hover:opacity-10 transition duration-500 blur"
									></div>

									<div class="flex flex-wrap items-center justify-between gap-4 mb-6">
										<div
											class="px-4 py-1.5 {color[2]} border border-{color[3]}-500/20 rounded-lg text-xs font-bold uppercase tracking-widest text-{color[3]}-400"
										>
											{experience.period}
										</div>
										<img
											src={experience.company_logo || '/default-company.png'}
											alt={experience.company}
											class="h-8 object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500"
										/>
									</div>

									<h3
										class="text-2xl font-bold text-[var(--text-main)] mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r {color[0]} {color[1]} transition-all duration-300"
									>
										{experience.title}
									</h3>
									<div class="text-[#e11a21] font-medium mb-6 flex items-center gap-2">
										<span class="w-6 h-px bg-[#e11a21]/30"></span>
										{experience.company}
									</div>

									<ul class="space-y-3 mb-8">
										{#each formatDescription(experience.description) as point}
											<li class="flex items-start gap-3 text-sm text-[var(--text-muted)] leading-relaxed">
												<span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#e11a21]/50 flex-shrink-0"
												></span>
												{point}
											</li>
										{/each}
									</ul>

									{#if technologies.length > 0}
										<div class="flex flex-wrap gap-2 pt-6 border-t border-[var(--border-main)]">
											{#each technologies as tech}
												<span
													class="px-3 py-1 bg-[var(--bg-main)] text-[var(--text-muted)] text-[10px] font-bold uppercase tracking-wider rounded-md border border-[var(--border-main)] group-hover:border-[#e11a21]/30 transition-colors"
												>
													{tech}
												</span>
											{/each}
										</div>
									{/if}
								</div>
							</div>

							<!-- Spacer Side (Desktop Only) -->
							<div class="hidden md:block md:w-[10%]"></div>
							<div class="hidden md:block md:w-[45%]">
								<div
									class="reveal {isLeft
										? 'md:text-left'
										: 'md:text-right'} p-8 opacity-40 group-hover:opacity-100 transition-opacity"
								>
									<span
										class="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white/10 to-transparent"
									>
										{index + 1}
									</span>
								</div>
							</div>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
