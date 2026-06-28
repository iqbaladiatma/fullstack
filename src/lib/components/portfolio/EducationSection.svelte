<script lang="ts">
	let { education } = $props();
</script>

<section id="education" class="py-12 bg-[#fbf8f0] relative overflow-hidden font-outfit">
	<div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
		<div class="bg-gradient-to-r from-[#1e293b] to-[#050515] rounded-3xl p-8 md:p-12 border border-gray-200 relative group overflow-hidden shadow-2xl reveal">
			<!-- Background Glow -->
			<div class="absolute -top-24 -right-24 w-64 h-64 bg-[#e11a21]/10 rounded-full blur-[80px] group-hover:bg-[#e11a21]/20 transition-all duration-700"></div>
			
			<div class="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
				<div class="flex-1">
					<span class="text-[#e11a21] font-bold tracking-widest uppercase text-xs mb-4 block">Education</span>
					{#each education as edu}
						<h2 class="text-3xl md:text-4xl font-black text-[#1b1b1b] mb-4">
							{edu.degree} @ <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#e11a21] to-[#e11a21]">{edu.school}</span>
						</h2>
						<div class="flex flex-wrap items-center gap-4 text-gray-600">
							<div class="flex items-center gap-2">
								<i class="fas fa-calendar-alt text-[#e11a21]"></i>
								<span>{edu.period}</span>
							</div>
							<div class="flex items-center gap-2">
								<i class="fas fa-map-marker-alt text-[#e11a21]"></i>
								<span>{edu.location}</span>
							</div>
							<div class="flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-400 rounded-full border border-green-500/20 text-xs font-bold">
								GPA: {edu.gpa}
							</div>
						</div>
					{/each}
				</div>
				
				<div class="flex-shrink-0">
					<div class="w-20 h-20 rounded-2xl bg-gray-100 border border-black/5 flex items-center justify-center text-3xl text-[#1b1b1b] group-hover:scale-110 group-hover:bg-[#e11a21]/10 group-hover:border-[#e11a21]/30 transition-all duration-500">
						<i class="fas fa-user-graduate"></i>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
