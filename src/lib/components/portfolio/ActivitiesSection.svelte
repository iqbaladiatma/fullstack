<script lang="ts">
	let { activities } = $props();

	const icons = {
		'Guest Lecturer': 'fas fa-university',
		'Workshop Facilitator': 'fas fa-chalkboard-teacher',
		'Technical Instructor': 'fas fa-code',
		'Delegate': 'fas fa-globe'
	};
</script>

<section id="leadership" class="py-20 md:py-32 bg-[#fbf8f0] relative overflow-hidden font-outfit">
	<!-- Aurora Background -->
	<div class="absolute inset-0 pointer-events-none">
		<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#e11a21]/5 rounded-full blur-[150px]"></div>
	</div>

	<div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
		<!-- Section Header -->
		<div class="text-center mb-20 reveal">
			<span class="text-[#e11a21] font-medium tracking-wider uppercase text-sm mb-3 block">Impact & Community</span>
			<h2 class="text-4xl md:text-5xl font-bold mb-6 text-[#1b1b1b]">
				Leadership & <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#e11a21] to-[#e11a21]">Activities</span>
			</h2>
			<div class="w-24 h-1.5 bg-gradient-to-r from-[#e11a21] to-[#e11a21] mx-auto rounded-full mb-8"></div>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
			{#each activities as activity}
				<div class="group relative bg-white/80 backdrop-blur-xl rounded-2xl p-8 border border-gray-200 hover:border-[#e11a21]/30 transition-all duration-500 shadow-2xl reveal glass-tilt">
					<!-- Top Right Decorative Icon -->
					<div class="absolute top-6 right-8 text-4xl text-[#1b1b1b]/5 group-hover:text-[#e11a21]/20 transition-colors duration-500">
						<i class={icons[activity.role.split(' (')[0] as keyof typeof icons] || 'fas fa-star'}></i>
					</div>

					<div class="relative z-10">
						<div class="flex items-center gap-2 mb-4">
							<span class="px-3 py-1 bg-[#e11a21]/10 text-[#e11a21] text-xs font-bold rounded-full border border-[#e11a21]/20 uppercase tracking-widest">
								{activity.period}
							</span>
							<span class="text-gray-600 text-xs">•</span>
							<span class="text-gray-600 text-xs">{activity.location}</span>
						</div>

						<h3 class="text-2xl font-bold text-[#1b1b1b] mb-2 group-hover:text-[#e11a21] transition-colors">
							{activity.role}
						</h3>
						<h4 class="text-lg font-medium text-[#e11a21]/80 mb-6">{activity.organization}</h4>

						<p class="text-gray-600 text-sm leading-relaxed mb-6">
							{activity.description}
						</p>

						{#if activity.details}
							<div class="space-y-3 mt-4 pt-4 border-t border-gray-200">
								<h5 class="text-xs font-bold text-[#1b1b1b] uppercase tracking-wider mb-2">Key Highlights:</h5>
								<ul class="space-y-2">
									{#each activity.details as detail}
										<li class="flex items-start gap-3 text-sm text-gray-600">
											<span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#e11a21] shrink-0"></span>
											<span>{detail}</span>
										</li>
									{/each}
								</ul>
							</div>
						{/if}

						{#if activity.impact}
							<div class="mt-6 flex items-center gap-3 bg-gray-100 p-4 rounded-xl border border-gray-200">
								<div class="w-10 h-10 rounded-full bg-[#e11a21]/10 flex items-center justify-center text-[#e11a21]">
									<i class="fas fa-chart-line"></i>
								</div>
								<div>
									<p class="text-xs font-bold text-gray-600 uppercase">Impact</p>
									<p class="text-sm text-gray-700">{activity.impact}</p>
								</div>
							</div>
						{/if}
					</div>

					<!-- Hover Glow -->
					<div class="absolute inset-0 bg-gradient-to-br from-[#e11a21]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>
				</div>
			{/each}
		</div>
	</div>
</section>
