<script lang="ts">
	let { data } = $props();

	let search = $state('');
	let selectedCategory = $state('all');

	let filteredGroupedServices = $derived.by(() => {
		const result: Record<string, any[]> = {};
		for (const [category, services] of Object.entries(data.groupedServices)) {
			if (selectedCategory !== 'all' && category !== selectedCategory) continue;

			const filtered = services.filter(
				(s) =>
					s.name.toLowerCase().includes(search.toLowerCase()) ||
					s.description.toLowerCase().includes(search.toLowerCase())
			);

			if (filtered.length > 0) {
				result[category] = filtered;
			}
		}
		return result;
	});

	function getCategoryTitle(category: string) {
		switch (category) {
			case 'website':
				return { prefix: 'Website', suffix: 'Development', color: 'blue' };
			case 'pc-service':
				return { prefix: 'PC Service', suffix: '& Assembly', color: 'green' };
			case 'bot':
				return { prefix: 'Bot', suffix: 'Development', color: 'blue' };
			case 'server':
				return { prefix: 'Server', suffix: 'Maintenance', color: 'orange' };
			case 'project':
				return { prefix: 'Project', suffix: 'Management', color: 'indigo' };
			default:
				return { prefix: category.charAt(0).toUpperCase() + category.slice(1), suffix: '', color: 'gray' };
		}
	}

	function getCategoryColor(category: string) {
		switch (category) {
			case 'website':
				return 'blue';
			case 'pc-service':
				return 'green';
			case 'bot':
				return 'blue';
			case 'server':
				return 'orange';
			default:
				return 'indigo';
		}
	}
</script>

<svelte:head>
	<title>Layanan Kami - DevServices</title>
</svelte:head>

<div class="font-inter">
	<!-- Hero Section -->
	<section class="py-32 bg-white relative overflow-hidden">
		<div class="absolute inset-0 opacity-30">
			<div
				class="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-full blur-3xl"
			></div>
			<div
				class="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-green-100 to-[#e11a21] rounded-full blur-3xl"
			></div>
		</div>

		<div class="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
			<div
				class="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-sm font-medium text-[#e11a21] mb-8"
			>
				<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
					<path
						fill-rule="evenodd"
						d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
						clip-rule="evenodd"
					/>
				</svg>
				Layanan Profesional
			</div>

			<h1 class="text-5xl md:text-6xl font-bold text-gray-900 leading-tight tracking-tight mb-6">
				Solusi Teknologi
				<span
					class="block mt-2 bg-gradient-to-r from-[#e11a21] via-[#e11a21] to-[#fecf3a] bg-clip-text text-transparent"
				>
					Untuk Bisnis Anda
				</span>
			</h1>

			<p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
				Dari website modern hingga maintenance server komprehensif. Kami menyediakan solusi
				teknologi end-to-end untuk kebutuhan bisnis Anda.
			</p>
		</div>
	</section>

	<!-- Filter & Search Section -->
	<section class="py-12 bg-gray-50 border-y border-gray-100">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<!-- Search Bar -->
			<div class="mb-6">
				<div class="max-w-md mx-auto">
					<div class="relative">
						<input
							type="text"
							bind:value={search}
							placeholder="Cari layanan..."
							class="w-full px-6 py-4 pl-12 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#e11a21] focus:border-transparent transition-all duration-300 bg-white shadow-sm"
						/>
						<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
							<svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
								></path>
							</svg>
						</div>
					</div>
				</div>
			</div>

			<!-- Category Filter -->
			<div class="flex flex-wrap justify-center gap-3">
				{#each Object.entries(data.categories) as [key, label]}
					<button
						onclick={() => (selectedCategory = key)}
						class="px-6 py-3 rounded-full font-medium transition-all duration-300 {selectedCategory ===
						key
							? 'bg-gray-900 text-[#1b1b1b] shadow-lg scale-105'
							: 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'}"
					>
						{label}
					</button>
				{/each}
			</div>
		</div>
	</section>

	<!-- Services Section -->
	<section class="py-20 bg-white">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			{#if Object.keys(filteredGroupedServices).length > 0}
				{#each Object.entries(filteredGroupedServices) as [category, services]}
					{@const title = getCategoryTitle(category)}
					<div class="mb-20">
						<!-- Category Header -->
						<div class="mb-12">
							<h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
								<span
									class="bg-gradient-to-r from-{title.color}-600 to-[#e11a21] bg-clip-text text-transparent"
									>{title.prefix}</span
								>
								{title.suffix}
							</h2>
							<div class="w-20 h-1 bg-gradient-to-r from-[#e11a21] to-[#e11a21] rounded-full"></div>
						</div>

						<!-- Services Grid -->
						<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
							{#each services as service, i}
								{@const color = getCategoryColor(service.category)}
								<div
									class="group relative bg-white rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 border border-gray-100"
								>
									<div
										class="absolute top-8 right-8 text-6xl font-bold text-gray-50 group-hover:text-[#e11a21]lue-50 transition-colors"
									>
										{(i + 1).toString().padStart(2, '0')}
									</div>

									<div class="relative">
										<div
											class="w-14 h-14 bg-{color}-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-{color}-600 transition-colors duration-300"
										>
											{#if service.category === 'website'}
												<svg
													class="w-7 h-7 text-[#e11a21] group-hover:text-[#1b1b1b] transition-colors"
													fill="none"
													stroke="currentColor"
													viewBox="0 0 24 24"
												>
													<path
														stroke-linecap="round"
														stroke-linejoin="round"
														stroke-width="2"
														d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
													/>
												</svg>
											{:else if service.category === 'pc-service'}
												<svg
													class="w-7 h-7 text-green-600 group-hover:text-[#1b1b1b] transition-colors"
													fill="none"
													stroke="currentColor"
													viewBox="0 0 24 24"
												>
													<path
														stroke-linecap="round"
														stroke-linejoin="round"
														stroke-width="2"
														d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
													/>
												</svg>
											{:else if service.category === 'bot'}
												<svg
													class="w-7 h-7 text-[#e11a21] group-hover:text-[#1b1b1b] transition-colors"
													fill="none"
													stroke="currentColor"
													viewBox="0 0 24 24"
												>
													<path
														stroke-linecap="round"
														stroke-linejoin="round"
														stroke-width="2"
														d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
													/>
												</svg>
											{:else if service.category === 'server'}
												<svg
													class="w-7 h-7 text-orange-600 group-hover:text-[#1b1b1b] transition-colors"
													fill="none"
													stroke="currentColor"
													viewBox="0 0 24 24"
												>
													<path
														stroke-linecap="round"
														stroke-linejoin="round"
														stroke-width="2"
														d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
													/>
												</svg>
											{:else}
												<svg
													class="w-7 h-7 text-indigo-600 group-hover:text-[#1b1b1b] transition-colors"
													fill="none"
													stroke="currentColor"
													viewBox="0 0 24 24"
												>
													<path
														stroke-linecap="round"
														stroke-linejoin="round"
														stroke-width="2"
														d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
													/>
												</svg>
											{/if}
										</div>

										<h3 class="text-2xl font-bold text-gray-900 mb-4">{service.name}</h3>

										<p class="text-gray-600 mb-6 leading-relaxed line-clamp-3">
											{service.description}
										</p>

										<div class="flex items-center gap-4 mb-6 text-sm">
											<div class="flex items-center text-green-600 font-semibold">
												<svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
													<path
														stroke-linecap="round"
														stroke-linejoin="round"
														stroke-width="2"
														d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
													></path>
												</svg>
												{service.price.toLocaleString('id-ID', {
													style: 'currency',
													currency: 'IDR',
													maximumFractionDigits: 0
												})}
											</div>
											{#if service.estimated_days}
												<div class="flex items-center text-gray-600">
													<svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
														<path
															stroke-linecap="round"
															stroke-linejoin="round"
															stroke-width="2"
															d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
														></path>
													</svg>
													{service.estimated_days} hari
												</div>
											{/if}
										</div>

										{#if service.features && service.features.length > 0}
											<div class="flex flex-wrap gap-2 mb-6">
												{#each service.features.slice(0, 2) as feature}
													<span
														class="px-3 py-1 bg-gray-50 text-gray-600 text-xs rounded-full border border-gray-200"
														>{feature}</span
													>
												{/each}
												{#if service.features.length > 2}
													<span
														class="px-3 py-1 bg-blue-50 text-[#e11a21] text-xs rounded-full border border-[#e11a21]"
														>+{service.features.length - 2}</span
													>
												{/if}
											</div>
										{/if}

										<a
											href="/dev/services/{service.slug}"
											class="inline-flex items-center text-{color}-600 font-semibold group-hover:gap-2 transition-all"
										>
											Lihat Detail
											<svg
												class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
												fill="none"
												stroke="currentColor"
												viewBox="0 0 24 24"
											>
												<path
													stroke-linecap="round"
													stroke-linejoin="round"
													stroke-width="2"
													d="M9 5l7 7-7 7"
												></path>
											</svg>
										</a>
									</div>
								</div>
							{/each}
						</div>
					</div>
				{/each}
			{:else}
				<!-- Empty State -->
				<div class="text-center py-20">
					<div class="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
						<svg class="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
							></path>
						</svg>
					</div>
					<h3 class="text-2xl font-bold text-gray-900 mb-2">Tidak Ada Layanan Ditemukan</h3>
					<p class="text-gray-600 mb-8">Coba ubah kata kunci pencarian atau filter kategori.</p>
					<button
						onclick={() => {
							search = '';
							selectedCategory = 'all';
						}}
						class="px-8 py-3 bg-gray-900 text-[#1b1b1b] font-semibold rounded-full hover:bg-gray-800 transition-colors"
					>
						Reset Pencarian
					</button>
				</div>
			{/if}
		</div>
	</section>

	<!-- CTA Section -->
	<section class="py-32 bg-gray-900 text-[#1b1b1b] relative overflow-hidden">
		<div class="absolute inset-0 opacity-10">
			<div
				class="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-full blur-3xl"
			></div>
			<div
				class="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-slate-500 to-orange-500 rounded-full blur-3xl"
			></div>
		</div>

		<div class="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
			<h2 class="text-4xl md:text-5xl font-bold mb-6 leading-tight">
				Butuh Layanan
				<span
					class="block mt-2 bg-gradient-to-r from-[#e11a21] via-[#e11a21] to-[#fecf3a] bg-clip-text text-transparent"
				>
					Custom?
				</span>
			</h2>
			<p class="text-xl text-gray-700 mb-12 max-w-2xl mx-auto">
				Tidak menemukan layanan yang sesuai? Konsultasikan kebutuhan spesifik Anda dengan tim kami.
			</p>
			<div class="flex flex-col sm:flex-row gap-4 justify-center">
				<a
					href="/dev/contact"
					class="group px-10 py-5 bg-white text-gray-900 font-bold rounded-full hover:bg-gray-100 transition-all duration-300 shadow-2xl flex items-center justify-center gap-2"
				>
					Konsultasi Gratis
					<svg
						class="w-5 h-5 group-hover:translate-x-1 transition-transform"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M17 8l4 4m0 0l-4 4m4-4H3"
						/>
					</svg>
				</a>
				<a
					href="https://wa.me/6281234567890"
					target="_blank"
					class="px-10 py-5 border-2 border-white text-[#1b1b1b] font-bold rounded-full hover:bg-[#fecf3a] hover:text-gray-900 transition-all duration-300 flex items-center justify-center gap-2"
				>
					WhatsApp
				</a>
			</div>
		</div>
	</section>
</div>

<style>
	.line-clamp-3 {
		display: -webkit-box;
		-webkit-line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
</style>
