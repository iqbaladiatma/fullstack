<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>Tentang Kami - DevServices</title>
</svelte:head>

<div class="font-inter">
	<!-- Hero Section -->
	<section class="py-20 bg-gradient-to-br from-[#e11a21] to-emerald-600">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
			<h1 class="text-5xl md:text-6xl font-bold text-[#1b1b1b] mb-6">
				Tentang <span class="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">Kami</span>
			</h1>
			<p class="text-xl text-[#e11a21] max-w-3xl mx-auto">
				{data.settings.company_description}
			</p>
		</div>
	</section>

	<!-- Company Overview -->
	<section class="py-20 bg-white">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
				<div>
					<h2 class="text-4xl font-bold text-gray-900 mb-6">
						Siapa <span class="bg-gradient-to-r from-[#e11a21] to-emerald-600 bg-clip-text text-transparent">Kami?</span>
					</h2>
					<p class="text-lg text-gray-600 mb-6 leading-relaxed">
						{data.settings.company_name} adalah tim teknologi yang berdedikasi untuk membantu bisnis berkembang 
						di era digital. Dengan pengalaman lebih dari 3 tahun, kami telah menangani berbagai 
						project mulai dari website sederhana hingga aplikasi enterprise yang kompleks.
					</p>
					<p class="text-lg text-gray-600 mb-8 leading-relaxed">
						Kami percaya bahwa teknologi harus mudah diakses dan memberikan nilai nyata bagi bisnis. 
						Itulah mengapa kami selalu mengutamakan kualitas, komunikasi yang jelas, dan kepuasan client 
						dalam setiap project yang kami kerjakan.
					</p>
					
					<!-- Stats -->
					<div class="grid grid-cols-2 gap-6">
						<div class="text-center p-4 bg-blue-50 rounded-lg">
							<div class="text-3xl font-bold text-[#e11a21] mb-2">{data.settings.total_projects}+</div>
							<div class="text-gray-600 font-medium">Project Selesai</div>
						</div>
						<div class="text-center p-4 bg-green-50 rounded-lg">
							<div class="text-3xl font-bold text-green-600 mb-2">{data.settings.total_clients}+</div>
							<div class="text-gray-600 font-medium">Client Puas</div>
						</div>
					</div>
				</div>

				<div class="flex justify-center">
					<div class="w-96 h-96 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-3xl flex items-center justify-center">
						<svg class="w-48 h-48 text-[#e11a21]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
						</svg>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Our Values -->
	<section class="py-20 bg-gradient-to-br from-gray-50 to-[#fecf3a]/10">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="text-center mb-16">
				<h2 class="text-4xl font-bold text-gray-900 mb-6">
					Nilai-Nilai <span class="bg-gradient-to-r from-[#e11a21] to-emerald-600 bg-clip-text text-transparent">Kami</span>
				</h2>
				<p class="text-xl text-gray-600 max-w-3xl mx-auto">
					Prinsip-prinsip yang menjadi fondasi dalam setiap project yang kami kerjakan
				</p>
			</div>

			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
				<div class="text-center group">
					<div class="w-20 h-20 bg-[#e11a21] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#e11a21] transition-colors duration-300">
						<svg class="w-10 h-10 text-[#e11a21]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
						</svg>
					</div>
					<h3 class="text-xl font-bold text-gray-900 mb-3">Kualitas Terjamin</h3>
					<p class="text-gray-600">Menggunakan teknologi terkini dan best practices untuk hasil yang optimal</p>
				</div>

				<div class="text-center group">
					<div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 transition-colors duration-300">
						<svg class="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
						</svg>
					</div>
					<h3 class="text-xl font-bold text-gray-900 mb-3">Cepat & Efisien</h3>
					<p class="text-gray-600">Timeline yang jelas dan pengerjaan yang tepat waktu sesuai kesepakatan</p>
				</div>

				<div class="text-center group">
					<div class="w-20 h-20 bg-[#e11a21] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#e11a21] transition-colors duration-300">
						<svg class="w-10 h-10 text-[#e11a21]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"></path>
						</svg>
					</div>
					<h3 class="text-xl font-bold text-gray-900 mb-3">Komunikasi Jelas</h3>
					<p class="text-gray-600">Update progress berkala dan komunikasi yang transparan sepanjang project</p>
				</div>

				<div class="text-center group">
					<div class="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-orange-200 transition-colors duration-300">
						<svg class="w-10 h-10 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path>
						</svg>
					</div>
					<h3 class="text-xl font-bold text-gray-900 mb-3">Support Berkelanjutan</h3>
					<p class="text-gray-600">Dukungan teknis dan maintenance setelah project selesai</p>
				</div>
			</div>
		</div>
	</section>

	<!-- Featured Projects -->
	{#if data.settings.featured_enabled && data.featuredProjects.length > 0}
		<section class="py-20 bg-white">
			<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div class="text-center mb-16">
					<h2 class="text-4xl font-bold text-gray-900 mb-6">
						{data.settings.featured_title} <span class="bg-gradient-to-r from-[#e11a21] to-emerald-600 bg-clip-text text-transparent">Unggulan</span>
					</h2>
					<p class="text-xl text-gray-600 max-w-3xl mx-auto">
						{data.settings.featured_subtitle}
					</p>
				</div>

				<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{#each data.featuredProjects as project}
						<div class="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
							{#if project.thumbnail}
								<div class="h-48 overflow-hidden">
									<img src={project.thumbnail} alt={project.title} 
										 class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
								</div>
							{:else}
								<div class="h-48 bg-gradient-to-br from-[#e11a21] to-[#e11a21] flex items-center justify-center">
									<svg class="w-16 h-16 text-[#e11a21]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
									</svg>
								</div>
							{/if}
							
							<div class="p-6">
								{#if project.is_featured}
									<span class="inline-flex items-center px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full mb-3">
										<svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
											<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
										</svg>
										FEATURED
									</span>
								{/if}
								
								<h3 class="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
								
								{#if project.tech_stack}
									<div class="flex flex-wrap gap-1 mb-4">
										{#each project.tech_stack.slice(0, 3) as tech}
											<span class="px-2 py-1 bg-[#e11a21] text-[#e11a21] text-xs rounded">{tech}</span>
										{/each}
										{#if project.tech_stack.length > 3}
											<span class="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">+{project.tech_stack.length - 3}</span>
										{/if}
									</div>
								{/if}
								
								<div class="flex items-center justify-between">
									{#if project.demo_url}
										<a href={project.demo_url} target="_blank" 
										   class="inline-flex items-center text-green-600 hover:text-green-700 text-sm font-medium">
											Demo
										</a>
									{/if}
									
									{#if project.repo_url}
										<a href={project.repo_url} target="_blank" 
										   class="inline-flex items-center text-gray-600 hover:text-gray-700 text-sm font-medium">
											Code
										</a>
									{/if}
								</div>
							</div>
						</div>
					{/each}
				</div>
			</div>
		</section>
	{/if}

	<!-- CTA Section -->
	<section class="py-20 bg-gradient-to-br from-[#e11a21] to-emerald-600">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
			<div class="max-w-3xl mx-auto">
				<h2 class="text-4xl md:text-5xl font-bold text-[#1b1b1b] mb-6">
					Siap Berkolaborasi?
				</h2>
				<p class="text-xl text-[#e11a21] mb-8">
					Mari diskusikan project Anda dan wujudkan ide menjadi kenyataan. 
					Tim kami siap membantu mengembangkan solusi teknologi yang tepat untuk bisnis Anda.
				</p>
				<div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
					<a href="/dev/contact" 
					   class="px-8 py-4 bg-white text-[#e11a21] font-semibold rounded-full hover:bg-blue-50 transform hover:scale-105 transition-all duration-300 shadow-lg">
						Mulai Project
					</a>
					<a href="/dev/services" 
					   class="px-8 py-4 border-2 border-white text-[#1b1b1b] font-semibold rounded-full hover:bg-[#fecf3a] hover:text-[#e11a21] transform hover:scale-105 transition-all duration-300">
						Lihat Layanan
					</a>
				</div>
			</div>
		</div>
	</section>
</div>
