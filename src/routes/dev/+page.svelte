<script lang="ts">
	let { data } = $props();

	const staticServices = [
		{
			id: 1,
			title: 'Web Development',
			description: 'Website modern dengan teknologi terkini. Fast, responsive, dan SEO optimized.',
			icon: 'code',
			color: 'blue',
			number: '01'
		},
		{
			id: 2,
			title: 'Bot Development',
			description: 'Otomatisasi bisnis dengan bot WhatsApp, Telegram & Discord untuk efisiensi maksimal.',
			icon: 'message',
			color: 'blue',
			number: '02'
		},
		{
			id: 3,
			title: 'Server Maintenance',
			description: 'Monitoring 24/7, backup otomatis, dan security updates untuk server Anda.',
			icon: 'server',
			color: 'green',
			number: '03'
		},
		{
			id: 4,
			title: 'PC Service & Build',
			description: 'Service komputer, rakit PC custom, dan upgrade hardware dengan garansi resmi.',
			icon: 'monitor',
			color: 'orange',
			number: '04'
		},
		{
			id: 5,
			title: 'Project Management',
			description: 'Lead project dengan metodologi Agile, team coordination, dan quality assurance.',
			icon: 'clipboard',
			color: 'indigo',
			number: '05'
		},
		{
			id: 6,
			title: 'IT Consultation',
			description: 'Analisis kebutuhan, tech strategy, dan digital transformation untuk bisnis Anda.',
			icon: 'lightbulb',
			color: 'slate',
			number: '06'
		}
	];
</script>

<svelte:head>
	<title>DevServices - Build Something Extraordinary</title>
	<meta
		name="description"
		content="Transformasi digital dimulai dari sini. Kami menciptakan solusi teknologi yang mengubah ide menjadi kenyataan."
	/>
</svelte:head>

<div class="font-inter">
	<!-- Hero Section -->
	<section class="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
		<!-- Subtle Background Elements -->
		<div class="absolute inset-0 overflow-hidden opacity-30">
			<div
				class="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-full blur-3xl animate-blob"
			></div>
			<div
				class="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-green-100 to-[#e11a21] rounded-full blur-3xl animate-blob animation-delay-2000"
			></div>
		</div>

		<div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
			<div class="space-y-8 animate-fade-in-up">
				<!-- Badge -->
				<div
					class="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-sm font-medium text-[#e11a21] hover:bg-[#e11a21] transition-colors cursor-default"
				>
					<span class="relative flex h-2 w-2">
						<span
							class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e11a21] opacity-75"
						></span>
						<span class="relative inline-flex rounded-full h-2 w-2 bg-[#e11a21]"></span>
					</span>
					Open for New Projects
				</div>

				<!-- Main Heading -->
				<h1 class="text-5xl md:text-7xl font-bold text-gray-900 leading-tight tracking-tight">
					Build Something
					<span
						class="block mt-2 bg-gradient-to-r from-[#e11a21] via-[#e11a21] to-[#fecf3a] bg-clip-text text-transparent transform hover:scale-[1.02] transition-transform duration-500 cursor-default"
					>
						Extraordinary
					</span>
				</h1>

				<!-- Subtitle -->
				<p class="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
					Transformasi digital dimulai dari sini. Kami menciptakan solusi teknologi yang mengubah
					ide menjadi kenyataan.
				</p>

				<!-- CTA Buttons -->
				<div class="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
					<a
						href="/dev/contact"
						class="group px-8 py-4 bg-gray-900 text-[#1b1b1b] font-semibold rounded-full hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2 transform hover:-translate-y-1"
					>
						Mulai Project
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
						href="/dev/services"
						class="px-8 py-4 border-2 border-gray-300 text-gray-900 font-semibold rounded-full hover:border-gray-900 transition-all duration-300 transform hover:-translate-y-1"
					>
						Lihat Layanan
					</a>
				</div>

				<!-- Trust Indicators -->
				<div class="flex flex-wrap justify-center gap-8 pt-12 text-sm text-gray-600">
					<div class="flex items-center gap-2">
						<svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
							<path
								fill-rule="evenodd"
								d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
								clip-rule="evenodd"
							/>
						</svg>
						50+ Projects
					</div>
					<div class="flex items-center gap-2">
						<svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
							<path
								fill-rule="evenodd"
								d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
								clip-rule="evenodd"
							/>
						</svg>
						30+ Happy Clients
					</div>
					<div class="flex items-center gap-2">
						<svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
							<path
								fill-rule="evenodd"
								d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
								clip-rule="evenodd"
							/>
						</svg>
						3+ Years Experience
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Services Section -->
	<section class="py-32 bg-gray-50">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="text-center max-w-3xl mx-auto mb-20">
				<h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Layanan Kami</h2>
				<p class="text-xl text-gray-600">
					Solusi teknologi lengkap untuk mengakselerasi pertumbuhan bisnis Anda
				</p>
			</div>

			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
				{#each staticServices as service}
					<div
						class="group relative bg-white rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden"
					>
						<div
							class="absolute top-8 right-8 text-6xl font-bold text-gray-50 group-hover:text-{service.color}-50 transition-colors duration-500"
						>
							{service.number}
						</div>
						<div class="relative z-10">
							<div
								class="w-14 h-14 bg-{service.color}-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-{service.color}-600 transition-colors duration-300 shadow-sm group-hover:shadow-md"
							>
								{#if service.icon === 'code'}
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
								{:else if service.icon === 'message'}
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
								{:else if service.icon === 'server'}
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
											d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
										/>
									</svg>
								{:else if service.icon === 'monitor'}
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
											d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
										/>
									</svg>
								{:else if service.icon === 'clipboard'}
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
											d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
										/>
									</svg>
								{:else if service.icon === 'lightbulb'}
									<svg
										class="w-7 h-7 text-gray-600 group-hover:text-[#1b1b1b] transition-colors"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="2"
											d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
										/>
									</svg>
								{/if}
							</div>
							<h3 class="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
							<p class="text-gray-600 mb-6 leading-relaxed">
								{service.description}
							</p>
							<a
								href="/dev/services"
								class="inline-flex items-center text-{service.color}-600 font-semibold group-hover:gap-2 transition-all group-hover:translate-x-1"
							>
								Learn More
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
									/>
								</svg>
							</a>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Why Choose Us -->
	<section class="py-32 bg-white">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="text-center max-w-3xl mx-auto mb-20">
				<h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Mengapa Memilih Kami?</h2>
				<p class="text-xl text-gray-600">
					Komitmen kami adalah memberikan hasil terbaik dengan standar profesional tertinggi
				</p>
			</div>

			<div class="grid grid-cols-1 md:grid-cols-4 gap-6">
				<div
					class="md:col-span-2 bg-gradient-to-br from-[#fecf3a]/10 to-[#fecf3a]/10 rounded-3xl p-10 hover:shadow-lg transition-all duration-300"
				>
					<div class="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
						<svg class="w-6 h-6 text-[#e11a21]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M13 10V3L4 14h7v7l9-11h-7z"
							/>
						</svg>
					</div>
					<h3 class="text-2xl font-bold text-gray-900 mb-3">Cepat & Efisien</h3>
					<p class="text-gray-700 leading-relaxed">
						Pengerjaan project dengan timeline yang jelas dan tepat waktu. Metodologi Agile
						memastikan delivery yang konsisten.
					</p>
				</div>

				<div
					class="md:col-span-2 bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-10 hover:shadow-lg transition-all duration-300"
				>
					<div class="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
						<svg
							class="w-6 h-6 text-green-600"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
							/>
						</svg>
					</div>
					<h3 class="text-2xl font-bold text-gray-900 mb-3">Kualitas Terjamin</h3>
					<p class="text-gray-700 leading-relaxed">
						Menggunakan teknologi terkini dan best practices industry. Code quality dengan testing
						yang comprehensive.
					</p>
				</div>

				<div
					class="md:col-span-1 bg-gradient-to-br from-[#fecf3a]/10 to-slate-50 rounded-3xl p-10 hover:shadow-lg transition-all duration-300"
				>
					<div class="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
						<svg
							class="w-6 h-6 text-[#e11a21]"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
							/>
						</svg>
					</div>
					<h3 class="text-xl font-bold text-gray-900 mb-3">Support 24/7</h3>
					<p class="text-gray-700 leading-relaxed">Tim support siap membantu kapan saja.</p>
				</div>

				<div
					class="md:col-span-3 bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl p-10 hover:shadow-lg transition-all duration-300"
				>
					<div class="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
						<svg
							class="w-6 h-6 text-orange-600"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
							/>
						</svg>
					</div>
					<h3 class="text-2xl font-bold text-gray-900 mb-3">Harga Kompetitif</h3>
					<p class="text-gray-700 leading-relaxed">
						Paket layanan dengan harga terjangkau dan value terbaik. Fleksibel untuk berbagai skala
						bisnis, dari startup hingga enterprise.
					</p>
				</div>
			</div>
		</div>
	</section>

	<!-- Stats Section -->
	<section class="py-20 bg-gray-900 text-[#1b1b1b]">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
				<div class="space-y-2 group">
					<div
						class="text-5xl font-bold bg-gradient-to-r from-[#e11a21] to-[#e11a21] bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300"
					>
						50+
					</div>
					<div class="text-gray-600 font-medium">Projects Completed</div>
				</div>
				<div class="space-y-2 group">
					<div
						class="text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300"
					>
						30+
					</div>
					<div class="text-gray-600 font-medium">Happy Clients</div>
				</div>
				<div class="space-y-2 group">
					<div
						class="text-5xl font-bold bg-gradient-to-r from-[#e11a21] to-[#fecf3a] bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300"
					>
						3+
					</div>
					<div class="text-gray-600 font-medium">Years Experience</div>
				</div>
				<div class="space-y-2 group">
					<div
						class="text-5xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300"
					>
						99%
					</div>
					<div class="text-gray-600 font-medium">Client Satisfaction</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Testimonials - Clean Design -->
	<section class="py-32 bg-gray-50">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="text-center max-w-3xl mx-auto mb-20">
				<h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Kata Mereka</h2>
				<p class="text-xl text-gray-600">
					Kepercayaan dan kepuasan client adalah motivasi terbesar kami
				</p>
			</div>

			<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
				<!-- Testimonial 1 -->
				<div class="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
					<div class="flex gap-1 mb-6">
						{#each Array(5) as _}
							<svg class="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
								<path
									d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
								/>
							</svg>
						{/each}
					</div>
					<p class="text-gray-700 mb-8 leading-relaxed italic">
						"Website e-commerce yang dibuat sangat profesional. Tim sangat responsif dan memahami
						kebutuhan bisnis kami."
					</p>
					<div class="flex items-center gap-4">
						<div
							class="w-12 h-12 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-full flex items-center justify-center text-[#1b1b1b] font-bold text-lg"
						>
							AS
						</div>
						<div>
							<div class="font-bold text-gray-900">Ahmad Syahrul</div>
							<div class="text-sm text-gray-600">CEO, Toko Online Berkah</div>
						</div>
					</div>
				</div>

				<!-- Testimonial 2 -->
				<div class="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
					<div class="flex gap-1 mb-6">
						{#each Array(5) as _}
							<svg class="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
								<path
									d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
								/>
							</svg>
						{/each}
					</div>
					<p class="text-gray-700 mb-8 leading-relaxed italic">
						"Bot WhatsApp untuk customer service sangat membantu. Respon otomatis 24/7 meningkatkan
						kepuasan pelanggan."
					</p>
					<div class="flex items-center gap-4">
						<div
							class="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-400 rounded-full flex items-center justify-center text-[#1b1b1b] font-bold text-lg"
						>
							SR
						</div>
						<div>
							<div class="font-bold text-gray-900">Siti Rahmawati</div>
							<div class="text-sm text-gray-600">Owner, Warung Makan</div>
						</div>
					</div>
				</div>

				<!-- Testimonial 3 -->
				<div class="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
					<div class="flex gap-1 mb-6">
						{#each Array(5) as _}
							<svg class="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
								<path
									d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
								/>
							</svg>
						{/each}
					</div>
					<p class="text-gray-700 mb-8 leading-relaxed italic">
						"Server maintenance yang sangat reliable. Uptime 99.9% dan support cepat tanggap. Highly
						recommended!"
					</p>
					<div class="flex items-center gap-4">
						<div
							class="w-12 h-12 bg-gradient-to-br from-[#e11a21] to-[#fecf3a] rounded-full flex items-center justify-center text-[#1b1b1b] font-bold text-lg"
						>
							BP
						</div>
						<div>
							<div class="font-bold text-gray-900">Budi Prasetyo</div>
							<div class="text-sm text-gray-600">IT Manager, PT Maju</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- CTA Section -->
	<section class="py-32 bg-gray-900 text-[#1b1b1b] relative overflow-hidden">
		<div class="absolute inset-0 opacity-10">
			<!-- Animated blobs for better UX -->
			<div
				class="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-full blur-3xl animate-blob"
			></div>
			<div
				class="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-slate-500 to-orange-500 rounded-full blur-3xl animate-blob animation-delay-2000"
			></div>
		</div>

		<div class="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
			<h2 class="text-4xl md:text-6xl font-bold mb-6 leading-tight">
				Mari Wujudkan<br />
				<span
					class="bg-gradient-to-r from-[#e11a21] via-[#e11a21] to-[#fecf3a] bg-clip-text text-transparent"
				>
					Ide Anda
				</span>
			</h2>
			<p class="text-xl text-gray-700 mb-12 max-w-2xl mx-auto leading-relaxed">
				Konsultasikan kebutuhan teknologi bisnis Anda dengan tim expert kami. Dapatkan solusi
				terbaik yang sesuai dengan budget dan timeline.
			</p>
			<div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
				<a
					href="/dev/contact"
					class="group px-10 py-5 bg-white text-gray-900 font-bold rounded-full hover:bg-gray-100 transition-all duration-300 shadow-2xl flex items-center gap-2 transform hover:-translate-y-1"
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
					class="px-10 py-5 border-2 border-white text-[#1b1b1b] font-bold rounded-full hover:bg-[#fecf3a] hover:text-gray-900 transition-all duration-300 flex items-center gap-2 transform hover:-translate-y-1"
				>
					<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
						<path
							d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.109"
						/>
					</svg>
					WhatsApp
				</a>
			</div>
		</div>
	</section>
</div>

<style>
	@keyframes fadeInUp {
		from {
			opacity: 0;
			transform: translateY(30px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.animate-fade-in-up {
		animation: fadeInUp 1s ease-out;
	}

    @keyframes blob {
        0% { transform: translate(0px, 0px) scale(1); }
        33% { transform: translate(30px, -50px) scale(1.1); }
        66% { transform: translate(-20px, 20px) scale(0.9); }
        100% { transform: translate(0px, 0px) scale(1); }
    }
    
    .animate-blob {
        animation: blob 7s infinite;
    }
    
    .animation-delay-2000 {
        animation-delay: 2s;
    }
</style>
