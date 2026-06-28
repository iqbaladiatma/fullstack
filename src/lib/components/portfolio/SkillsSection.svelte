<script lang="ts">
	let { technicalSkills, professionalSkills, tools } = $props();
</script>

<section id="skills" class="py-20 sm:py-32 bg-[var(--bg-main)] text-[var(--text-main)] relative overflow-hidden font-outfit transition-colors duration-300">
	<!-- Background Gradients (Optimized) -->
	<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[500px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#e11a21]/10 via-transparent to-transparent pointer-events-none"></div>

	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
		<!-- Header -->
		<div class="text-center mb-16 sm:mb-24 reveal">
			<span class="text-[#e11a21] font-medium tracking-wider uppercase text-sm mb-3 block">Expertise</span>
			<h2 class="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-[var(--text-main)]">
				My <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#e11a21] to-[#e11a21]">Skills</span>
			</h2>
			<div class="w-24 h-1.5 bg-gradient-to-r from-[#e11a21] to-[#e11a21] mx-auto rounded-full mb-8"></div>
			<p class="text-lg text-[var(--text-muted)] max-w-2xl mx-auto leading-relaxed">
				I specialize in building high-performance web applications using modern technologies and best practices.
			</p>
		</div>

		<!-- Skills Grid -->
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-20">
			<!-- Technical Skills -->
			<div class="bg-[var(--bg-card)]/80 backdrop-blur-xl rounded-3xl p-8 border border-[var(--border-main)] hover:border-[#e11a21]/30 transition-all duration-500 group reveal-left">
				<h3 class="text-2xl font-bold mb-8 flex items-center gap-3 text-[var(--text-main)]">
					<div class="w-10 h-10 rounded-lg bg-[#e11a21]/10 flex items-center justify-center text-[#e11a21] group-hover:scale-110 transition-transform">
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
					</div>
					Technical Stack
				</h3>
				<div class="space-y-6">
					{#each technicalSkills as skill}
						<div class="space-y-2">
							<div class="flex justify-between items-end">
								<span class="font-bold text-[var(--text-main)]">{skill.name}</span>
								<span class="text-xs font-bold text-[#e11a21]">{skill.level}%</span>
							</div>
							<div class="h-2 bg-[var(--bg-main)] rounded-full overflow-hidden border border-[var(--border-main)]">
								<div 
									class="skill-bar h-full bg-gradient-to-r from-[#e11a21] to-[#e11a21] rounded-full"
									style="--target-width: {skill.level}"
								></div>
							</div>
						</div>
					{/each}
				</div>
			</div>

			<!-- Professional Skills -->
			<div class="bg-[var(--bg-card)]/80 backdrop-blur-xl rounded-3xl p-8 border border-[var(--border-main)] hover:border-[#e11a21]/30 transition-all duration-500 group reveal-right">
				<h3 class="text-2xl font-bold mb-8 flex items-center gap-3 text-[var(--text-main)]">
					<div class="w-10 h-10 rounded-lg bg-[#e11a21]/10 flex items-center justify-center text-[#e11a21] group-hover:scale-110 transition-transform">
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
					</div>
					Core Strengths
				</h3>
				<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
					{#each professionalSkills as skill}
						<div class="p-5 bg-[var(--bg-main)] rounded-2xl border border-[var(--border-main)] hover:border-[#e11a21]/30 transition-all group/card">
							<div class="flex items-center gap-3">
								<div class="w-2 h-2 rounded-full bg-[#e11a21] group-hover/card:scale-150 transition-transform"></div>
								<span class="font-medium text-[var(--text-main)]">{skill.name}</span>
							</div>
						</div>
					{/each}
				</div>
			</div>
		</div>

		<!-- Tools & Technologies -->
		<div class="text-center reveal">
			<h3 class="text-xl font-bold text-[var(--text-main)] mb-10 opacity-60 uppercase tracking-widest">Tools & Technologies</h3>
			<div class="flex flex-wrap justify-center gap-6 sm:gap-10">
				{#each tools as tool}
					<div class="group relative">
						<div class="absolute inset-0 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-2xl blur opacity-0 group-hover:opacity-40 transition duration-500"></div>
						<div class="relative bg-[var(--bg-card)] p-6 rounded-2xl border border-[var(--border-main)] hover:border-black/10 w-28 h-28 sm:w-32 sm:h-32 flex flex-col items-center justify-center gap-3 transition-transform duration-300 group-hover:-translate-y-1">
							{#if tool.is_icon_image}
								<img src={tool.display_icon} alt={tool.name} class="w-10 h-10 object-contain grayscale group-hover:grayscale-0 transition-all duration-300" />
							{:else if tool.icon}
								<div class="text-4xl text-[var(--text-muted)] group-hover:text-[#e11a21] transition-colors">
									{#if tool.icon.includes('<svg')}
										{@html tool.icon}
									{:else}
										<i class={tool.icon}></i>
									{/if}
								</div>
							{/if}
							<span class="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] group-hover:text-[var(--text-main)] transition-colors">{tool.name}</span>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
