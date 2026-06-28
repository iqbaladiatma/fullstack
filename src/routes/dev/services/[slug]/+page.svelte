<script lang="ts">
	let { data } = $props();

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

	function getCategoryVisualColor(category: string) {
		switch (category) {
			case 'website':
				return { from: 'blue', to: 'blue', icon: 'blue' };
			case 'pc-service':
				return { from: 'green', to: 'emerald', icon: 'green' };
			case 'bot':
				return { from: 'blue', to: 'slate', icon: 'blue' };
			case 'server':
				return { from: 'orange', to: 'red', icon: 'orange' };
			default:
				return { from: 'indigo', to: 'blue', icon: 'indigo' };
		}
	}

	const visual = $derived(getCategoryVisualColor(data.service.category));
	const color = $derived(getCategoryColor(data.service.category));
</script>

<svelte:head>
	<title>{data.service.name} - DevServices</title>
</svelte:head>

<div class="font-inter">
	<!-- Breadcrumb -->
	<section class="py-6 bg-gray-50 border-b border-gray-100">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<nav class="flex" aria-label="Breadcrumb">
				<ol class="flex items-center space-x-2 text-sm">
					<li>
						<a href="/dev" class="text-gray-600 hover:text-gray-900 transition-colors font-medium"
							>Home</a
						>
					</li>
					<li>
						<svg class="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
							<path
								fill-rule="evenodd"
								d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
								clip-rule="evenodd"
							></path>
						</svg>
					</li>
					<li>
						<a
							href="/dev/services"
							class="text-gray-600 hover:text-gray-900 transition-colors font-medium">Layanan</a
						>
					</li>
					<li>
						<svg class="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
							<path
								fill-rule="evenodd"
								d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
								clip-rule="evenodd"
							></path>
						</svg>
					</li>
					<li>
						<span class="text-gray-900 font-semibold">{data.service.name}</span>
					</li>
				</ol>
			</nav>
		</div>
	</section>

	<!-- Service Detail Header -->
	<section class="py-24 bg-white">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
				<!-- Service Info -->
				<div>
					<div
						class="inline-flex items-center gap-2 px-4 py-2 bg-{color}-50 text-{color}-700 rounded-full text-sm font-medium mb-6"
					>
						<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
							<path
								fill-rule="evenodd"
								d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
								clip-rule="evenodd"
							/>
						</svg>
						{data.categoryLabel}
					</div>

					<h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
						{data.service.name}
					</h1>

					<p class="text-xl text-gray-600 mb-8 leading-relaxed">
						{data.service.description}
					</p>

					<!-- Price & Duration Cards -->
					<div class="grid grid-cols-2 gap-4 mb-8">
						<div
							class="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100"
						>
							<div class="flex items-center mb-2">
								<svg
									class="w-5 h-5 text-green-600 mr-2"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
									></path>
								</svg>
								<span class="text-sm font-medium text-green-700">Harga</span>
							</div>
							<p class="text-2xl font-bold text-gray-900">
								{data.service.price.toLocaleString('id-ID', {
									style: 'currency',
									currency: 'IDR',
									maximumFractionDigits: 0
								})}
							</p>
						</div>

						{#if data.service.estimated_days}
							<div
								class="bg-gradient-to-br from-[#fecf3a]/10 to-indigo-50 rounded-2xl p-6 border border-[#e11a21]"
							>
								<div class="flex items-center mb-2">
									<svg
										class="w-5 h-5 text-[#e11a21] mr-2"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="2"
											d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
										></path>
									</svg>
									<span class="text-sm font-medium text-[#e11a21]">Estimasi</span>
								</div>
								<p class="text-2xl font-bold text-gray-900">{data.service.estimated_days} Hari</p>
							</div>
						{/if}
					</div>

					<!-- CTA Buttons -->
					<div class="flex flex-col sm:flex-row gap-4">
						<a
							href="/dev/contact"
							class="group px-8 py-4 bg-gray-900 text-[#1b1b1b] font-semibold rounded-full hover:bg-gray-800 transition-all duration-300 text-center flex items-center justify-center gap-2"
						>
							Pesan Sekarang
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
									d="M13 7l5 5m0 0l-5 5m5-5H6"
								/>
							</svg>
						</a>
						<a
							href="https://wa.me/6281234567890?text=Halo, saya tertarik dengan layanan {data.service
								.name}"
							target="_blank"
							class="px-8 py-4 border-2 border-gray-300 text-gray-700 hover:border-green-500 hover:text-green-600 font-semibold rounded-full transition-all duration-300 text-center flex items-center justify-center gap-2"
						>
							WhatsApp
						</a>
					</div>
				</div>

				<!-- Service Icon/Visual -->
				<div class="flex justify-center">
					<div class="relative">
						<div
							class="w-80 h-80 bg-gradient-to-br from-{visual.from}-100 to-{visual.to}-100 rounded-3xl flex items-center justify-center"
						>
							{#if data.service.category === 'website'}
								<svg
									class="w-40 h-40 text-[#e11a21]"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="1"
										d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
									/>
								</svg>
							{:else if data.service.category === 'pc-service'}
								<svg
									class="w-40 h-40 text-green-600"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="1"
										d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
									/>
								</svg>
							{:else if data.service.category === 'bot'}
								<svg
									class="w-40 h-40 text-[#e11a21]"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="1"
										d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
									/>
								</svg>
							{:else if data.service.category === 'server'}
								<svg
									class="w-40 h-40 text-orange-600"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="1"
										d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
									/>
								</svg>
							{:else}
								<svg
									class="w-40 h-40 text-indigo-600"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="1"
										d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
									/>
								</svg>
							{/if}
						</div>
						<div
							class="absolute inset-0 bg-gradient-to-br from-{visual.from}-400 to-{visual.to}-400 rounded-3xl blur-3xl opacity-20 -z-10"
						></div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Features Section -->
	{#if data.service.features && data.service.features.length > 0}
		<section class="py-20 bg-gray-50">
			<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div class="mb-12">
					<h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Fitur yang Anda Dapatkan</h2>
					<div class="w-20 h-1 bg-gradient-to-r from-[#e11a21] to-[#e11a21] rounded-full"></div>
				</div>

				<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
					{#each data.service.features as feature}
						<div
							class="flex items-center gap-4 p-6 bg-white rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-lg transition-all duration-300"
						>
							<div
								class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0"
							>
								<svg class="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
									<path
										fill-rule="evenodd"
										d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
										clip-rule="evenodd"
									></path>
								</svg>
							</div>
							<span class="text-gray-700 font-medium flex-1">{feature}</span>
						</div>
					{/each}
				</div>
			</div>
		</section>
	{/if}

	<!-- Process Section -->
	<section class="py-20 bg-white">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="text-center mb-16">
				<h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Proses Pengerjaan</h2>
				<p class="text-xl text-gray-600">Langkah-langkah yang kami lakukan untuk hasil terbaik</p>
			</div>

			<div class="grid grid-cols-1 md:grid-cols-4 gap-8">
				{#each [{ n: '1', t: 'Konsultasi', d: 'Diskusi kebutuhan project' }, { n: '2', t: 'Perencanaan', d: 'Timeline dan strategi' }, { n: '3', t: 'Pengerjaan', d: 'Development berkala' }, { n: '4', t: 'Delivery', d: 'Testing & handover' }] as step}
					<div class="text-center group">
						<div class="relative mb-6">
							<div
								class="w-20 h-20 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300"
							>
								<span class="text-3xl font-bold text-[#e11a21]">{step.n}</span>
							</div>
						</div>
						<h3 class="text-xl font-bold text-gray-900 mb-2">{step.t}</h3>
						<p class="text-gray-600">{step.d}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Related Services -->
	{#if data.relatedServices.length > 0}
		<section class="py-20 bg-gray-50">
			<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div class="mb-12">
					<h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Layanan Terkait</h2>
					<p class="text-xl text-gray-600">Layanan lain yang mungkin Anda butuhkan</p>
				</div>

				<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
					{#each data.relatedServices as related}
						<div
							class="bg-white rounded-2xl p-8 border border-gray-100 hover:border-[#e11a21] hover:shadow-xl transition-all duration-300 group"
						>
							<h3
								class="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#e11a21] transition-colors"
							>
								{related.name}
							</h3>
							<p class="text-gray-600 mb-6 line-clamp-2">{related.description}</p>
							<div class="flex items-center justify-between">
								<span class="text-lg font-bold text-green-600"
									>{related.price.toLocaleString('id-ID', {
										style: 'currency',
										currency: 'IDR',
										maximumFractionDigits: 0
									})}</span
								>
								<a
									href="/dev/services/{related.slug}"
									class="inline-flex items-center text-[#e11a21] font-semibold group-hover:gap-2 transition-all"
								>
									Detail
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
		</section>
	{/if}

	<!-- CTA Section -->
	<section class="py-24 bg-gray-900 text-[#1b1b1b] relative overflow-hidden">
		<div class="absolute inset-0 opacity-10">
			<div
				class="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-full blur-3xl"
			></div>
			<div
				class="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-slate-500 to-orange-500 rounded-full blur-3xl"
			></div>
		</div>

		<div class="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
			<h2 class="text-3xl md:text-5xl font-bold mb-6 leading-tight">
				Siap Memulai<br />
				<span
					class="bg-gradient-to-r from-[#e11a21] via-[#e11a21] to-[#fecf3a] bg-clip-text text-transparent"
				>
					{data.service.name}?
				</span>
			</h2>
			<p class="text-xl text-gray-700 mb-12 max-w-2xl mx-auto">
				Konsultasikan kebutuhan Anda dengan tim expert kami. Dapatkan solusi terbaik yang sesuai.
			</p>
			<div class="flex flex-col sm:flex-row gap-4 justify-center">
				<a
					href="/dev/contact"
					class="group px-10 py-5 bg-white text-gray-900 font-bold rounded-full hover:bg-gray-100 transition-all duration-300 shadow-2xl inline-flex items-center justify-center gap-2"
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
					href="https://wa.me/6281234567890?text=Halo, saya tertarik dengan layanan {data.service
						.name}"
					target="_blank"
					class="px-10 py-5 border-2 border-white text-[#1b1b1b] font-bold rounded-full hover:bg-[#fecf3a] hover:text-gray-900 transition-all duration-300 inline-flex items-center justify-center gap-2"
				>
					WhatsApp
				</a>
			</div>
		</div>
	</section>
</div>

<style>
	.line-clamp-2 {
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
</style>
