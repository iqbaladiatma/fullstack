<script lang="ts">
	const runningAnnouncements = [
		{
			type: 'jasa',
			icon: 'code',
			badge_color: 'from-[#e11a21] to-[#e11a21]',
			card_glow: 'hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]',
			title: 'Jasa Pembuatan Website',
			description: 'Website profesional: landing page, e-commerce, hingga web aplikasi custom.',
			features: ['Desain Modern', 'SEO Friendly', 'Free Hosting'],
			price: 'Rp 500K',
			cta: 'Konsultasi',
			link: 'https://wa.me/6285175877758?text=Halo, saya tertarik dengan jasa pembuatan website'
		},
		{
			type: 'promo',
			icon: 'message',
			badge_color: 'from-emerald-500 to-teal-600',
			card_glow: 'hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]',
			title: 'Bot Telegram Custom',
			description: 'Bot otomatis untuk notifikasi, customer service, dan grup management.',
			features: ['Custom Fitur', 'Integrasi API', 'Support 24/7'],
			price: 'Rp 300K',
			cta: 'Pesan',
			link: 'https://wa.me/6285175877758?text=Halo, saya tertarik dengan Bot Telegram Custom'
		}
	];

	// Duplicate items for seamless marquee
	const marqueeItems = [...runningAnnouncements, ...runningAnnouncements, ...runningAnnouncements, ...runningAnnouncements];
</script>

<section
	id="pengumuman"
	class="py-8 sm:py-12 relative overflow-hidden bg-[#fbf8f0] font-outfit border-y border-gray-200"
>
	<!-- Animated Orbs -->
	<div class="absolute inset-0 overflow-hidden pointer-events-none">
		<div class="absolute top-0 left-1/4 w-32 h-32 bg-[#e11a21]/10 rounded-full blur-[50px] animate-pulse"></div>
		<div class="absolute bottom-0 right-1/4 w-32 h-32 bg-[#e11a21]/10 rounded-full blur-[50px] animate-pulse animation-delay-1000"></div>
	</div>

	<div class="relative max-w-7xl mx-auto reveal">
		<!-- Header -->
		<div class="flex items-center justify-between px-4 sm:px-6 lg:px-8 mb-8">
			<div class="flex items-center gap-3">
				<span class="relative flex h-3 w-3">
				  <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
				  <span class="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
				</span>
				<h2 class="text-xl font-bold text-[#1b1b1b] tracking-wide uppercase">Live Updates</h2>
			</div>
			<div class="hidden sm:block text-sm text-gray-600">
				Running Promo & Services
			</div>
		</div>

		<!-- Running Cards Container -->
		<div class="marquee-wrapper relative mask-linear-fade">
			<div class="marquee-container overflow-hidden py-4">
				<div class="marquee-track flex gap-6">
					{#each marqueeItems as announcement}
						<a
							href={announcement.link}
							target="_blank"
							rel="noopener noreferrer"
							class="group flex-shrink-0 w-[240px] sm:w-[300px] md:w-[320px]"
						>
							<div
								class="relative bg-white/80 backdrop-blur-md rounded-2xl p-5 border border-black/5 hover:border-[#e11a21]/30 transition-all duration-300 h-full {announcement.card_glow} hover:-translate-y-1"
							>
								<!-- Live Badge -->
								<div class="absolute -top-2 -right-2 z-10">
									<div class="bg-gradient-to-r from-red-500 to-orange-500 text-[#1b1b1b] text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg flex items-center gap-1">
										<span class="w-1.5 h-1.5 bg-white rounded-full animate-blink"></span>
										LIVE
									</div>
								</div>

								<!-- Header -->
								<div class="flex items-center gap-3 mb-3">
									<div class="w-10 h-10 bg-gradient-to-br {announcement.badge_color} rounded-lg flex items-center justify-center text-[#1b1b1b] shadow-lg">
										{#if announcement.icon === 'code'}
											<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
										{:else}
											<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
										{/if}
									</div>
									<div class="min-w-0 flex-1">
										<span class="inline-block px-2 py-0.5 bg-gray-100 border border-black/5 text-gray-600 text-[10px] font-semibold rounded-full uppercase tracking-wider mb-1">
											{announcement.type}
										</span>
										<h3 class="text-sm font-bold text-[#1b1b1b] truncate group-hover:text-[#e11a21] transition-colors">
											{announcement.title}
										</h3>
									</div>
								</div>

								<!-- Description -->
								<p class="text-gray-600 text-xs mb-3 line-clamp-2 leading-relaxed h-8">
									{announcement.description}
								</p>

								<!-- Features -->
								<div class="flex flex-wrap gap-1.5 mb-4">
									{#each announcement.features as feature}
										<span class="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 border border-gray-200 rounded-full text-[10px] text-gray-600">
											<svg class="w-2 h-2 text-emerald-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>
											{feature}
										</span>
									{/each}
								</div>

								<!-- Price & CTA -->
								<div class="flex items-center justify-between pt-3 border-t border-gray-200">
									<div class="text-sm font-bold text-[#1b1b1b] group-hover:text-[#e11a21] transition-colors">
										{announcement.price}
									</div>
									<div class="flex items-center gap-1 text-xs font-medium text-[#e11a21] group-hover:translate-x-1 transition-transform">
										{announcement.cta}
										<svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
									</div>
								</div>
							</div>
						</a>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.mask-linear-fade {
		mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
	}

	.marquee-track {
		width: max-content;
		animation: marquee-scroll 40s linear infinite;
	}

	.marquee-track:hover {
		animation-play-state: paused;
	}

	@keyframes marquee-scroll {
		0% { transform: translateX(0); }
		100% { transform: translateX(-50%); }
	}

	.animate-blink {
		animation: blink 1s step-end infinite;
	}

	@keyframes blink {
		0%, 100% { opacity: 1; }
		50% { opacity: 0; }
	}

	/* Responsive Durations */
	@media (max-width: 640px) {
		.marquee-track { animation-duration: 25s; }
	}
</style>
