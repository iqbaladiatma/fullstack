<script lang="ts">
	import { enhance } from '$app/forms';

	let { form } = $props();
	let loading = $state(false);
</script>

<svelte:head>
	<title>Kontak Kami - DevServices</title>
</svelte:head>

<div class="font-inter">
	<!-- Hero Section -->
	<section
		class="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center overflow-hidden bg-white"
	>
		<!-- Subtle Background Elements -->
		<div class="absolute inset-0 overflow-hidden opacity-30">
			<div
				class="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-full blur-3xl"
			></div>
			<div
				class="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-green-100 to-[#e11a21] rounded-full blur-3xl"
			></div>
		</div>

		<div class="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
			<div class="space-y-4 md:space-y-6 animate-fade-in-up">
				<!-- Badge -->
				<div
					class="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-sm font-medium text-[#e11a21]"
				>
					<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
						<path
							fill-rule="evenodd"
							d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
							clip-rule="evenodd"
						/>
					</svg>
					Respon Cepat
				</div>

				<!-- Main Heading -->
				<h1 class="text-4xl md:text-6xl font-bold text-gray-900 leading-tight tracking-tight">
					Mari Wujudkan
					<span
						class="block mt-2 bg-gradient-to-r from-[#e11a21] via-[#e11a21] to-[#fecf3a] bg-clip-text text-transparent"
					>
						Visi Digital Anda
					</span>
				</h1>

				<!-- Subtitle -->
				<p class="text-base md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
					Konsultasikan kebutuhan teknologi bisnis Anda dengan tim expert kami. Dapatkan solusi
					terbaik yang sesuai dengan budget dan timeline.
				</p>
			</div>
		</div>
	</section>

	<!-- Contact Form & Info Section -->
	<section class="py-12 md:py-24 bg-gray-50">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
				<!-- Contact Form -->
				<div class="lg:col-span-2 lg:order-2">
					<div class="bg-white rounded-3xl p-6 md:p-10 border border-gray-100 shadow-sm">
						<h2 class="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Kirim Pesan</h2>
						<p class="text-gray-600 mb-6 md:mb-8 text-sm md:text-base">
							Ceritakan detail kebutuhan project Anda
						</p>

						{#if form?.success}
							<div class="mb-6 p-4 bg-green-50 border-l-4 border-green-500 text-green-700 rounded-lg">
								<div class="flex items-center">
									<svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
										<path
											fill-rule="evenodd"
											d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
											clip-rule="evenodd"
										/>
									</svg>
									{form.success}
								</div>
							</div>
						{/if}

						{#if form?.message}
							<div class="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg">
								{form.message}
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
							class="space-y-5 md:space-y-6"
						>
							<div class="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
								<div>
									<label for="name" class="block text-sm font-semibold text-gray-700 mb-2"
										>Nama Lengkap *</label
									>
									<input
										type="text"
										id="name"
										name="name"
										required
										class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#e11a21] focus:border-transparent transition-all duration-300 text-sm md:text-base"
										placeholder="John Doe"
									/>
								</div>

								<div>
									<label for="email" class="block text-sm font-semibold text-gray-700 mb-2"
										>Email *</label
									>
									<input
										type="email"
										id="email"
										name="email"
										required
										class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#e11a21] focus:border-transparent transition-all duration-300 text-sm md:text-base"
										placeholder="john@example.com"
									/>
								</div>
							</div>

							<div class="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
								<div>
									<label for="service" class="block text-sm font-semibold text-gray-700 mb-2"
										>Layanan yang Dibutuhkan *</label
									>
									<select
										id="service"
										name="service"
										required
										class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#e11a21] focus:border-transparent transition-all duration-300 text-sm md:text-base"
									>
										<option value="">Pilih Layanan</option>
										<option value="website">Website Development</option>
										<option value="pc-service">PC Service & Assembly</option>
										<option value="bot">Bot Development</option>
										<option value="server">Server Maintenance</option>
										<option value="project">Project Management</option>
										<option value="consultation">Konsultasi IT</option>
										<option value="other">Lainnya</option>
									</select>
								</div>

								<div>
									<label for="budget" class="block text-sm font-semibold text-gray-700 mb-2"
										>Budget (Opsional)</label
									>
									<select
										id="budget"
										name="budget"
										class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#e11a21] focus:border-transparent transition-all duration-300 text-sm md:text-base"
									>
										<option value="">Pilih Range Budget</option>
										<option value="< 1 juta">&lt; Rp 1 Juta</option>
										<option value="1-5 juta">Rp 1 - 5 Juta</option>
										<option value="5-10 juta">Rp 5 - 10 Juta</option>
										<option value="10-25 juta">Rp 10 - 25 Juta</option>
										<option value="> 25 juta">&gt; Rp 25 Juta</option>
										<option value="diskusi">Perlu Diskusi</option>
									</select>
								</div>
							</div>

							<div>
								<label for="message" class="block text-sm font-semibold text-gray-700 mb-2"
									>Pesan *</label
								>
								<textarea
									id="message"
									name="message"
									rows="5"
									required
									class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#e11a21] focus:border-transparent transition-all duration-300 text-sm md:text-base"
									placeholder="Ceritakan detail kebutuhan project Anda..."
								></textarea>
							</div>

							<button
								type="submit"
								disabled={loading}
								class="w-full px-6 md:px-8 py-3 md:py-4 bg-gray-900 text-[#1b1b1b] font-semibold rounded-xl hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group text-sm md:text-base disabled:opacity-50"
							>
								<span>{loading ? 'Mengirim...' : 'Kirim Pesan'}</span>
								{#if !loading}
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
											d="M14 5l7 7m0 0l-7 7m7-7H3"
										/>
									</svg>
								{/if}
							</button>
						</form>
					</div>
				</div>

				<!-- Contact Info Cards -->
				<div class="lg:col-span-1 lg:order-1 space-y-4 md:space-y-6">
					<div class="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm">
						<h3 class="text-lg md:text-xl font-bold text-gray-900 mb-5 md:mb-6">Kontak Langsung</h3>
						<div class="space-y-5 md:space-y-6">
							<a href="https://wa.me/62895403003558" target="_blank" class="flex items-start group">
								<div
									class="w-11 h-11 md:w-12 md:h-12 bg-green-100 rounded-2xl flex items-center justify-center mr-3 md:mr-4 group-hover:bg-green-600 transition-colors duration-300 flex-shrink-0"
								>
									<svg
										class="w-5 h-5 md:w-6 md:h-6 text-green-600 group-hover:text-[#1b1b1b] transition-colors"
										fill="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.109"
										/>
									</svg>
								</div>
								<div>
									<h4 class="font-semibold text-gray-900 mb-1 text-sm md:text-base">WhatsApp</h4>
									<p class="text-xs md:text-sm text-gray-600">+62 895-4030-03558</p>
									<p class="text-[10px] md:text-xs text-green-600 mt-1">Respon &lt; 1 jam</p>
								</div>
							</a>

							<a href="https://t.me/@herebou" target="_blank" class="flex items-start group">
								<div
									class="w-11 h-11 md:w-12 md:h-12 bg-[#e11a21] rounded-2xl flex items-center justify-center mr-3 md:mr-4 group-hover:bg-[#e11a21] transition-colors duration-300 flex-shrink-0"
								>
									<svg
										class="w-5 h-5 md:w-6 md:h-6 text-[#e11a21] group-hover:text-[#1b1b1b] transition-colors"
										fill="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
										/>
									</svg>
								</div>
								<div>
									<h4 class="font-semibold text-gray-900 mb-1 text-sm md:text-base">Telegram</h4>
									<p class="text-xs md:text-sm text-gray-600">@herebou</p>
									<p class="text-[10px] md:text-xs text-[#e11a21] mt-1">Chat langsung</p>
								</div>
							</a>

							<a href="mailto:iqbalmuhammadadiatma@gmail.com" class="flex items-start group">
								<div
									class="w-11 h-11 md:w-12 md:h-12 bg-[#e11a21] rounded-2xl flex items-center justify-center mr-3 md:mr-4 group-hover:bg-[#e11a21] transition-colors duration-300 flex-shrink-0"
								>
									<svg
										class="w-5 h-5 md:w-6 md:h-6 text-[#e11a21] group-hover:text-[#1b1b1b] transition-colors"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="2"
											d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
										></path>
									</svg>
								</div>
								<div>
									<h4 class="font-semibold text-gray-900 mb-1 text-sm md:text-base">Email</h4>
									<p class="text-xs md:text-sm text-gray-600">iqbalmuhammadadiatma@gmail.com</p>
									<p class="text-[10px] md:text-xs text-[#e11a21] mt-1">Respon &lt; 4 jam</p>
								</div>
							</a>
						</div>
					</div>

					<!-- Office Hours -->
					<div class="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm">
						<h3 class="text-lg md:text-xl font-bold text-gray-900 mb-5 md:mb-6">Jam Operasional</h3>
						<div class="space-y-3">
							<div class="flex justify-between items-center">
								<span class="text-gray-600 text-xs md:text-sm">Senin - Jumat</span>
								<span class="font-semibold text-gray-900 text-xs md:text-sm">09:00 - 18:00</span>
							</div>
							<div class="flex justify-between items-center">
								<span class="text-gray-600 text-xs md:text-sm">Sabtu</span>
								<span class="font-semibold text-gray-900 text-xs md:text-sm">09:00 - 15:00</span>
							</div>
							<div class="flex justify-between items-center">
								<span class="text-gray-600 text-xs md:text-sm">Minggu</span>
								<span class="font-semibold text-orange-600 text-xs md:text-sm">Emergency</span>
							</div>
						</div>
						<div class="mt-5 md:mt-6 p-3 md:p-4 bg-blue-50 rounded-2xl">
							<p class="text-xs md:text-sm text-[#e11a21]">
								<strong>Support 24/7</strong> untuk client maintenance server
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- FAQ Section -->
	<section class="py-12 md:py-24 bg-white">
		<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="text-center mb-10 md:mb-16">
				<h2 class="text-3xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
					Pertanyaan yang Sering Diajukan
				</h2>
				<p class="text-base md:text-xl text-gray-600">
					Temukan jawaban untuk pertanyaan umum tentang layanan kami
				</p>
			</div>

			<div class="space-y-3 md:space-y-4">
				{#each [{ q: 'Berapa lama waktu pengerjaan website?', a: 'Waktu pengerjaan bervariasi tergantung kompleksitas project. Website sederhana (5-10 halaman) biasanya 1-2 minggu, sedangkan e-commerce atau aplikasi web kompleks bisa 4-8 minggu.' }, { q: 'Apakah ada garansi untuk layanan yang diberikan?', a: 'Ya, kami memberikan garansi 30 hari untuk bug fixing pada website dan 1 tahun garansi untuk hardware PC yang kami rakit. Server maintenance memiliki SLA 99.9% uptime.' }, { q: 'Bagaimana sistem pembayaran?', a: 'Kami menggunakan sistem pembayaran bertahap: 50% di awal project, 30% saat progress 70%, dan 20% sisanya setelah project selesai dan client approve.' }, { q: 'Apakah bisa maintenance website setelah selesai?', a: 'Tentu saja! Kami menyediakan paket maintenance bulanan yang mencakup update content, security updates, backup, dan technical support.' }, { q: 'Apakah melayani client dari luar kota?', a: 'Ya, kami melayani client dari seluruh Indonesia. Untuk layanan PC service, kami bisa koordinasi via remote atau kirim teknisi ke lokasi (dengan biaya tambahan).' }] as faq}
					<div
						class="bg-gray-50 rounded-2xl md:rounded-3xl p-5 md:p-8 border border-gray-100 hover:border-gray-200 transition-colors"
					>
						<h3 class="text-base md:text-lg font-bold text-gray-900 mb-2 md:mb-3">{faq.q}</h3>
						<p class="text-sm md:text-base text-gray-600 leading-relaxed">
							{faq.a}
						</p>
					</div>
				{/each}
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
</style>
