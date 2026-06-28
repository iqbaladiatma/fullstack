<script lang="ts">
	let { contactData } = $props();

	let formData = $state({
		name: '',
		email: '',
		project_type: '',
		budget: '',
		message: ''
	});

	function handleSubmit(e: Event) {
		e.preventDefault();
		
		const text = `Halo Iqbal, saya ingin berdiskusi mengenai proyek:
*Nama:* ${formData.name}
*Email:* ${formData.email}
*Tipe Proyek:* ${formData.project_type || 'Belum ditentukan'}
*Budget:* ${formData.budget || 'Belum ditentukan'}

*Pesan:*
${formData.message}`;

		const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
		window.open(waUrl, '_blank');
		
		// Reset form
		formData = {
			name: '',
			email: '',
			project_type: '',
			budget: '',
			message: ''
		};
	}

	const whatsappNumber = $derived((contactData.whatsapp || '+62895403003558').replace(/[^0-9+]/g, ''));
</script>

<section id="contact" class="py-20 sm:py-32 bg-[var(--bg-main)] text-[var(--text-main)] relative overflow-hidden font-outfit transition-colors duration-300">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
		<!-- Header -->
		<div class="text-center mb-16 sm:mb-24 reveal">
			<span class="text-[#e11a21] font-medium tracking-wider uppercase text-sm mb-3 block">Get in Touch</span>
			<h2 class="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-[var(--text-main)]">
				Let's Work <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#e11a21] to-[#fecf3a]">Together</span>
			</h2>
			<div class="w-24 h-1.5 bg-gradient-to-r from-[#e11a21] to-[#fecf3a] mx-auto rounded-full mb-8"></div>
			<p class="text-lg text-gray-600 max-w-2xl mx-auto px-2 leading-relaxed">
				Have an idea? Let's build something amazing together.
			</p>
		</div>

		<div class="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
			<!-- Contact Info -->
			<div class="lg:col-span-2 order-2 lg:order-1 space-y-8 reveal-left">
				<div class="bg-[var(--bg-card)]/50 backdrop-blur-xl rounded-3xl p-8 border border-[var(--border-main)] shadow-2xl space-y-8 glass-tilt">
					<h3 class="text-2xl font-bold text-[var(--text-main)] mb-6">Contact Info</h3>
					
					<!-- Location -->
					<div class="flex items-start gap-4 group">
						<div class="w-12 h-12 rounded-xl bg-[#e11a21]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#e11a21]/20 transition-colors border border-[#e11a21]/20">
							<svg class="w-6 h-6 text-[#e11a21]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
						</div>
						<div>
							<div class="text-sm text-[var(--text-muted)] mb-1">Location</div>
							<div class="text-[var(--text-main)] font-medium">{contactData.location || 'Indonesia, Central Java'}</div>
						</div>
					</div>

					<!-- Email -->
					<div class="flex items-start gap-4 group">
						<div class="w-12 h-12 rounded-xl bg-[#e11a21]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#e11a21]/20 transition-colors border border-[#e11a21]/20">
							<svg class="w-6 h-6 text-[#e11a21]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
						</div>
						<div>
							<div class="text-sm text-[var(--text-muted)] mb-1">Email</div>
							<a href="mailto:{contactData.email || 'computeritindonesia@gmail.com'}" class="text-[var(--text-main)] font-medium hover:text-[#e11a21] transition-colors">
								{contactData.email || 'computeritindonesia@gmail.com'}
							</a>
						</div>
					</div>

					<!-- WhatsApp -->
					<a
						href="https://wa.me/{whatsappNumber}"
						target="_blank"
						class="flex items-center justify-center gap-3 px-6 py-4 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl hover:bg-green-500/20 transition-all duration-300 group mt-8"
					>
						<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" /></svg>
						<span class="font-semibold">Chat on WhatsApp</span>
					</a>
				</div>
			</div>

			<!-- Contact Form -->
			<div class="lg:col-span-3 order-1 lg:order-2 reveal-right">
				<div class="bg-[var(--bg-card)]/80 backdrop-blur-xl rounded-3xl p-8 border border-[var(--border-main)] shadow-2xl">
					<h3 class="text-2xl font-bold text-[var(--text-main)] mb-8 flex items-center gap-3">
						<span class="text-[#e11a21]">✉️</span> Send a Message
					</h3>

					<form onsubmit={handleSubmit} class="space-y-6" autocomplete="off">
						<div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
							<div>
								<label for="name" class="block text-sm font-medium text-[var(--text-muted)] mb-2">Name</label>
								<input
									id="name"
									type="text"
									bind:value={formData.name}
									required
									placeholder="Your Name"
									class="w-full px-4 py-3 bg-[var(--bg-main)] border border-[var(--border-main)] rounded-xl focus:border-[#e11a21] focus:ring-1 focus:ring-[#e11a21] outline-none transition-all text-[var(--text-main)] placeholder-gray-600"
								/>
							</div>
							<div>
								<label for="email" class="block text-sm font-medium text-[var(--text-muted)] mb-2">Email</label>
								<input
									id="email"
									type="email"
									bind:value={formData.email}
									required
									placeholder="email@example.com"
									class="w-full px-4 py-3 bg-[var(--bg-main)] border border-[var(--border-main)] rounded-xl focus:border-[#e11a21] focus:ring-1 focus:ring-[#e11a21] outline-none transition-all text-[var(--text-main)] placeholder-gray-600"
								/>
							</div>
						</div>

						<div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
							<div>
								<label for="project_type" class="block text-sm font-medium text-[var(--text-muted)] mb-2">Project Type</label>
								<select
									id="project_type"
									bind:value={formData.project_type}
									class="w-full px-4 py-3 bg-[var(--bg-main)] border border-[var(--border-main)] rounded-xl focus:border-[#e11a21] focus:ring-1 focus:ring-[#e11a21] outline-none transition-all text-[var(--text-main)]"
								>
									<option value="" disabled selected>Select Type</option>
									<option value="website">Website Development</option>
									<option value="mobile">Mobile App</option>
									<option value="uiux">UI/UX Design</option>
									<option value="maintenance">Maintenance</option>
									<option value="other">Other</option>
								</select>
							</div>
							<div>
								<label for="budget" class="block text-sm font-medium text-[var(--text-muted)] mb-2">Budget</label>
								<select
									id="budget"
									bind:value={formData.budget}
									class="w-full px-4 py-3 bg-[var(--bg-main)] border border-[var(--border-main)] rounded-xl focus:border-[#e11a21] focus:ring-1 focus:ring-[#e11a21] outline-none transition-all text-[var(--text-main)]"
								>
									<option value="" disabled selected>Select Range</option>
									<option value="small">&lt; $500</option>
									<option value="medium">$500 - $1000</option>
									<option value="large">$1000 - $3000</option>
									<option value="enterprise">&gt; $3000</option>
								</select>
							</div>
						</div>

						<div>
							<label for="message" class="block text-sm font-medium text-[var(--text-muted)] mb-2">Message</label>
							<textarea
								id="message"
								bind:value={formData.message}
								required
								rows="4"
								placeholder="Tell me about your project..."
								class="w-full px-4 py-3 bg-[var(--bg-main)] border border-[var(--border-main)] rounded-xl focus:border-[#e11a21] focus:ring-1 focus:ring-[#e11a21] outline-none transition-all resize-none text-[var(--text-main)] placeholder-gray-600"
							></textarea>
						</div>

						<button
							type="submit"
							class="w-full px-8 py-4 bg-gradient-to-r from-[#e11a21] to-[#fecf3a] text-[#1b1b1b] rounded-xl hover:from-[#c8161d] hover:to-slate-700 transition-all duration-300 transform hover:scale-[1.02] font-semibold shadow-lg hover:shadow-[#e11a21]/25 flex items-center justify-center gap-2 btn-magnetic"
						>
							<span class="relative z-10">Send Message</span>
							<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
						</button>
					</form>
				</div>
			</div>
		</div>
	</div>
</section>
