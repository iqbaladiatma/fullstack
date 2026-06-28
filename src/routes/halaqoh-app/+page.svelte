<script lang="ts">
	import { enhance } from '$app/forms';

	let { form } = $props();
	let showModal = $state(false);
	let loading = $state(false);

	const features = [
		{
			title: 'Manajemen Santri',
			description: 'Kelola data santri, kelompok halaqoh, dan riwayat hafalan dengan mudah.',
			icon: 'fas fa-users'
		},
		{
			title: 'Monitoring Hafalan',
			description: 'Pantau progress hafalan santri secara real-time dengan grafik yang informatif.',
			icon: 'fas fa-chart-line'
		},
		{
			title: 'Laporan Otomatis',
			description: 'Generate laporan perkembangan santri untuk wali murid hanya dengan satu klik.',
			icon: 'fas fa-file-alt'
		},
		{
			title: 'Multi Platform',
			description: 'Akses data dari mana saja melalui aplikasi Android, iOS, maupun Desktop.',
			icon: 'fas fa-mobile-alt'
		},
		{
			title: 'Cloud Sync',
			description: 'Data tersinkronisasi secara otomatis antar perangkat dengan aman.',
			icon: 'fas fa-cloud'
		},
		{
			title: 'Notifikasi Wali',
			description: 'Kirim update setoran hafalan langsung ke WhatsApp atau aplikasi wali murid.',
			icon: 'fas fa-bell'
		}
	];
</script>

<svelte:head>
	<title>Halaqoh App - Aplikasi Manajemen Tahfidz Modern</title>
	<link
		rel="stylesheet"
		href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
	/>
</svelte:head>

<div class="min-h-screen font-sans bg-[#fbf8f0]">
	<!-- Hero Section -->
	<section class="relative overflow-hidden py-20 lg:py-32">
		<div class="absolute inset-0 bg-gradient-to-br from-emerald-900 via-green-800 to-teal-900"></div>

		<div class="absolute inset-0 overflow-hidden">
			<div
				class="absolute top-20 left-10 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl animate-pulse"
			></div>
			<div
				class="absolute bottom-20 right-10 w-96 h-96 bg-teal-400/15 rounded-full blur-3xl animate-pulse"
			></div>
		</div>

		<div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex flex-col lg:flex-row items-center justify-between gap-12">
				<div class="flex-1 text-center lg:text-left">
					<div
						class="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-black/10 mb-6"
					>
						<span class="relative flex h-3 w-3">
							<span
								class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
							></span>
							<span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
						</span>
						<span class="text-emerald-200 text-sm font-medium">Android App Available</span>
					</div>

					<h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1b1b1b] mb-6">
						<span
							class="bg-gradient-to-r from-emerald-300 via-green-200 to-teal-300 bg-clip-text text-transparent"
						>
							Halaqoh App
						</span>
					</h1>

					<p class="text-lg md:text-xl text-emerald-100/80 mb-8 max-w-xl mx-auto lg:mx-0">
						Aplikasi manajemen tahfidz Al-Qur'an modern yang dirancang untuk memudahkan pengelolaan
						halaqoh, pemantauan hafalan santri, dan komunikasi antara ustadz dengan wali murid.
					</p>

					<div class="flex flex-wrap justify-center lg:justify-start gap-6 mb-8">
						<div class="text-center">
							<div class="text-3xl font-bold text-[#1b1b1b]">1.2.0</div>
							<div class="text-emerald-300/70 text-sm">Versi</div>
						</div>
						<div class="w-px bg-gray-200 hidden sm:block"></div>
						<div class="text-center">
							<div class="text-3xl font-bold text-[#1b1b1b]">15 MB</div>
							<div class="text-emerald-300/70 text-sm">Ukuran</div>
						</div>
						<div class="w-px bg-gray-200 hidden sm:block"></div>
						<div class="text-center">
							<div class="text-3xl font-bold text-[#1b1b1b]">Android</div>
							<div class="text-emerald-300/70 text-sm">Platform</div>
						</div>
					</div>

					<div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
						<button
							onclick={() => (showModal = true)}
							class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-[#1b1b1b] font-bold text-lg rounded-2xl shadow-2xl shadow-emerald-500/30 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 overflow-hidden w-full sm:w-auto"
						>
							<i class="fab fa-android mr-3 text-2xl"></i>
							Sample Aplikasi
						</button>

						<a
							href="#features"
							class="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-[#fecf3a]/20 backdrop-blur-sm text-[#1b1b1b] font-semibold text-lg rounded-2xl border border-black/10 transition-all duration-300"
						>
							<i class="fas fa-info-circle mr-3"></i>
							Lihat Fitur
						</a>
					</div>
				</div>

				<div class="flex-1 flex justify-center">
					<div class="relative">
						<div
							class="absolute inset-0 bg-gradient-to-br from-emerald-400/30 to-teal-400/30 blur-3xl rounded-full scale-75"
						></div>

						<div class="relative w-64 sm:w-72 md:w-80">
							<div
								class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-[3rem] p-3 shadow-2xl border border-gray-700/50"
							>
								<div class="rounded-[2.5rem] overflow-hidden aspect-[9/19] relative bg-black">
									<div
										class="w-full h-full bg-gradient-to-br from-emerald-600 to-green-700 flex items-center justify-center text-center p-6"
									>
										<div>
											<i class="fas fa-image text-[#1b1b1b]/40 text-5xl mb-4"></i>
											<p class="text-[#1b1b1b]/60 text-sm">Screenshot</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Features Section -->
	<section id="features" class="py-20 bg-[#fbf8f0]">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="text-center mb-16">
				<div
					class="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 rounded-full border border-emerald-500/20 mb-4"
				>
					<i class="fas fa-star text-emerald-400"></i>
					<span class="text-emerald-400 text-sm font-medium">Fitur Unggulan</span>
				</div>
				<h2 class="text-3xl md:text-4xl font-bold text-[#1b1b1b] mb-4">
					Kenapa <span class="text-emerald-400">Halaqoh App</span>?
				</h2>
				<p class="text-gray-600 max-w-2xl mx-auto">
					Didesain khusus untuk memudahkan musyrif dalam mengelola halaqoh tahfidz dengan fitur
					lengkap dan modern.
				</p>
			</div>

			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{#each features as feature}
					<div class="group relative">
						<div
							class="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-emerald-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10"
						>
							<div
								class="w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-emerald-500/20"
							>
								<i class="{feature.icon} text-[#1b1b1b] text-xl"></i>
							</div>

							<h3
								class="text-xl font-bold text-[#1b1b1b] mb-2 group-hover:text-emerald-400 transition-colors duration-300"
							>
								{feature.title}
							</h3>
							<p class="text-gray-600">
								{feature.description}
							</p>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Modal -->
	{#if showModal}
		<div class="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
			<div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
				<div
					class="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity backdrop-blur-sm"
					onclick={() => (showModal = false)}
				></div>

				<span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true"
					>&#8203;</span
				>

				<div
					class="inline-block align-bottom bg-gray-800 rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full border border-gray-700 mx-4 sm:mx-0"
				>
					<div class="bg-gray-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
						<div class="sm:flex sm:items-start">
							<div
								class="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-emerald-100/10 sm:mx-0 sm:h-10 sm:w-10 mb-4 sm:mb-0"
							>
								<i class="fas fa-download text-emerald-400"></i>
							</div>
							<div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
								<h3 class="text-lg leading-6 font-bold text-[#1b1b1b]">Download Sample Aplikasi</h3>
								<div class="mt-2">
									<p class="text-sm text-gray-600 mb-6">
										Silakan isi data berikut sebelum mendownload sample aplikasi.
									</p>

									{#if form?.success}
										<div class="mb-6 p-4 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30">
											{form.success}
										</div>
									{/if}

									<form
										method="POST"
										action="?/submit"
										use:enhance={() => {
											loading = true;
											return async ({ update }) => {
												loading = false;
												update();
											};
										}}
									>
										<div class="space-y-5">
											<div>
												<label for="name" class="block text-sm font-medium text-gray-700 mb-1"
													>Nama Lengkap</label
												>
												<input
													type="text"
													name="name"
													id="name"
													required
													class="block w-full rounded-xl bg-gray-700/50 border-gray-600 text-[#1b1b1b] shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm py-3 px-4 transition-colors"
													placeholder="Masukkan nama lengkap"
												/>
											</div>

											<div>
												<label for="school" class="block text-sm font-medium text-gray-700 mb-1"
													>Nama Sekolah / Pondok Pesantren</label
												>
												<input
													type="text"
													name="school"
													id="school"
													required
													class="block w-full rounded-xl bg-gray-700/50 border-gray-600 text-[#1b1b1b] shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm py-3 px-4 transition-colors"
													placeholder="Nama instansi"
												/>
											</div>

											<div>
												<label
													for="studentsCount"
													class="block text-sm font-medium text-gray-700 mb-1"
													>Jumlah Santri (Kira-kira)</label
												>
												<input
													type="number"
													name="studentsCount"
													id="studentsCount"
													required
													class="block w-full rounded-xl bg-gray-700/50 border-gray-600 text-[#1b1b1b] shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm py-3 px-4 transition-colors"
													placeholder="Contoh: 100"
												/>
											</div>
										</div>

										<div class="mt-8 sm:mt-6 sm:flex sm:flex-row-reverse gap-3">
											<button
												type="submit"
												disabled={loading}
												class="w-full inline-flex justify-center items-center rounded-xl border border-transparent shadow-lg shadow-emerald-500/20 px-4 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-base font-bold text-[#1b1b1b] hover:from-emerald-600 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 sm:w-auto sm:text-sm transition-all duration-300"
											>
												<i class="fas fa-download mr-2"></i>
												{loading ? 'Mengirim...' : 'Download Sekarang'}
											</button>
											<button
												type="button"
												onclick={() => (showModal = false)}
												class="mt-3 w-full inline-flex justify-center items-center rounded-xl border border-gray-600 shadow-sm px-4 py-3 bg-gray-700/50 text-base font-medium text-gray-700 hover:bg-gray-700 hover:text-[#1b1b1b] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 sm:mt-0 sm:w-auto sm:text-sm transition-all duration-300"
											>
												Batal
											</button>
										</div>
									</form>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	{/if}
</div>
