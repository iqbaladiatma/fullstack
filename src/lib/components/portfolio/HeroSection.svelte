<script lang="ts">
	import { onMount } from 'svelte';
	import { t } from '$lib/i18n';

	let { heroData } = $props();

	let typedText = $state('');
	let textIndex = 0;
	let charIndex = 0;
	let isDeleting = false;

	let texts = $derived(heroData.typing_texts || ['Full Stack Engineer', 'AI Enthusiast', 'Creative Thinker']);

	function type() {
		const currentText = texts[textIndex];
		if (isDeleting) {
			typedText = currentText.substring(0, charIndex--);
		} else {
			typedText = currentText.substring(0, charIndex++);
		}

		let typeSpeed = isDeleting ? 50 : 100;

		if (!isDeleting && charIndex === currentText.length + 1) {
			isDeleting = true;
			setTimeout(type, 2000);
		} else if (isDeleting && charIndex === -1) {
			isDeleting = false;
			textIndex = (textIndex + 1) % texts.length;
			setTimeout(type, 500);
		} else {
			setTimeout(type, typeSpeed);
		}
	}

	onMount(() => {
		type();
        
        // Lightweight CSS Entry Animation Timer
        setTimeout(() => {
            const reveals = document.querySelectorAll('.hero-reveal');
            reveals.forEach((el, index) => {
                setTimeout(() => el.classList.add('is-visible'), index * 100);
            });
            
            setTimeout(() => {
                const imgReveal = document.querySelector('.hero-image-reveal');
                if (imgReveal) imgReveal.classList.add('is-visible');
            }, 400); // slight delay after texts
        }, 100);

		return () => {};
	});

	let nameParts = $derived((heroData.name || 'Iqbal Adiatma').split(' '));
	let firstName = $derived(nameParts[0]);
	let lastName = $derived(nameParts.slice(1).join(' '));
</script>

<section id="home" class="relative min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] overflow-hidden flex items-center justify-center font-outfit transition-colors duration-300">
	<!-- Aurora Background (Optimized) -->
	<div class="absolute inset-0 w-full h-full pointer-events-none">
		<div class="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#e11a21]/20 via-transparent to-transparent rounded-full bg-parallax" data-parallax="0.2"></div>
		<div class="absolute top-[10%] right-[-10%] w-[50%] h-[50%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#e11a21]/20 via-transparent to-transparent rounded-full bg-parallax" data-parallax="-0.1"></div>
		<div class="absolute bottom-[-20%] left-[10%] w-[60%] h-[60%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#e11a21]/10 via-transparent to-transparent rounded-full bg-parallax" data-parallax="0.3"></div>
	</div>

	<!-- Scanline/Grid Overlay -->
	<div class="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.1] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>

	<div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 lg:pt-0">
		<div class="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
			
			<!-- Left Content -->
			<div class="text-center lg:text-left space-y-8 order-2 lg:order-1">
				<!-- Availability Badge -->
				<div class="hero-reveal flex justify-center lg:justify-start transform hover:scale-105 transition-transform duration-300">
					<div class="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-border bg-gray-100 backdrop-blur-md border border-black/5 shadow-lg shadow-[#e11a21]/10">
						<span class="relative flex h-2.5 w-2.5">
							<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
							<span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
						</span>
						<span class="text-xs sm:text-sm font-medium tracking-wide text-emerald-300 uppercase">{$t('hero.available')}</span>
					</div>
				</div>

				<!-- Main Headline -->
				<div class="hero-reveal space-y-4">
					<h1 class="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-[#1b1b1b] leading-[1.1]">
						Hello, I'm <br class="hidden lg:block" />
						<span class="text-transparent bg-clip-text bg-gradient-to-r from-[#e11a21] via-slate-400 to-[#e11a21] animate-gradient-x">
							{firstName}
						</span>
					</h1>
					
					<div class="h-8 sm:h-10 lg:h-12 flex items-center justify-center lg:justify-start gap-3">
						<span class="text-xl sm:text-2xl lg:text-3xl text-gray-600 font-light">{$t('hero.build')}</span>
						<div class="relative inline-block">
							<span class="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1b1b1b] relative z-10">
								{typedText}
							</span>
							<span class="absolute -bottom-1 left-0 w-full h-3 bg-[#e11a21]/30 -z-0 skew-x-12"></span>
						</div>
						<span class="w-[3px] h-8 sm:h-10 bg-[#e11a21] animate-blink"></span>
					</div>
				</div>

				<!-- Description -->
				<p class="hero-reveal text-base sm:text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
					{heroData.description || "Transforming ideas into digital reality. Specialized in building exceptional digital experiences with modern technologies."}
				</p>

				<!-- CTA Buttons -->
				<div class="hero-reveal flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
					<a href="#portfolio" class="group relative px-8 py-4 bg-white text-black font-bold rounded-xl overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-all duration-300">
						<div class="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-gray-200 to-transparent -translate-x-full group-hover:animate-shine"></div>
						<span class="relative flex items-center gap-2">
							{$t('hero.view_portfolio')}
							<svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
						</span>
					</a>
					<a href="#contact" class="group px-8 py-4 bg-gray-100 text-[#1b1b1b] font-semibold rounded-xl border border-black/5 hover:bg-[#fecf3a]/10 hover:border-black/10 backdrop-blur-md transition-all duration-300 flex items-center gap-2 justify-center">
						<span>{$t('hero.contact_me')}</span>
					</a>
				</div>
				
				<!-- Tech Stack Mini -->
				<div class="hero-reveal pt-8 border-t border-[var(--border-main)] flex flex-wrap gap-6 items-center justify-center lg:justify-start opacity-70">
					<span class="text-sm text-[var(--text-muted)] uppercase tracking-wider">{$t('hero.tech_stack')}</span>
					<div class="flex gap-4 text-2xl text-gray-600">
						<i class="fas fa-cube hover:text-[#FF3E00] transition-colors cursor-pointer" title="SvelteKit"></i>
						<i class="fab fa-js hover:text-[#F7DF1E] transition-colors cursor-pointer" title="TypeScript/JavaScript"></i>
						<i class="fas fa-wind hover:text-[#38B2AC] transition-colors cursor-pointer" title="Tailwind CSS"></i>
						<i class="fab fa-node hover:text-[#339933] transition-colors cursor-pointer" title="Node.js"></i>
						<i class="fas fa-database hover:text-[#00758F] transition-colors cursor-pointer" title="MySQL"></i>
					</div>
				</div>
			</div>

			<!-- Right Visual -->
			<div class="hero-image-reveal relative flex justify-center order-1 lg:order-2">
				<div class="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[500px] lg:h-[500px]">
					<!-- Glowing Orb Behind (Optimized) -->
					<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#e11a21]/20 via-transparent to-transparent rounded-full animate-pulse-slow"></div>
					
					<!-- Main Image Container -->
					<div 
						class="glass-tilt relative w-full h-full rounded-[2rem] overflow-hidden border border-black/5 bg-gray-100 backdrop-blur-sm shadow-2xl shadow-blue-900/20 rotate-3 transition-all duration-500 group"
					>
						{#if heroData.image}
							<img
								src={heroData.image}
								alt="Profile"
								class="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 tilt-child"
                                data-depth="0.05"
							/>
						{:else}
							<div class="w-full h-full flex items-center justify-center bg-gray-800 text-gray-600">
								<span class="text-6xl font-bold opacity-20">IA</span>
							</div>
						{/if}
						
						<!-- Overlay Gradient -->
						<div class="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-60"></div>
					</div>

					<!-- Floating Glass Cards -->
					<div 
						class="absolute -right-4 top-10 p-4 rounded-xl glass-card animate-float animation-delay-1000 hidden sm:block tilt-child"
                        data-depth="0.15"
					>
						<div class="flex items-center gap-3">
							<div class="w-10 h-10 rounded-lg bg-[#e11a21]/20 flex items-center justify-center text-[#e11a21]">
								<i class="fas fa-code text-xl"></i>
							</div>
							<div>
								<div class="text-xs text-gray-600">Lines of Code</div>
								<div class="text-lg font-bold text-[#1b1b1b]">100k+</div>
							</div>
						</div>
					</div>

					<div 
						class="absolute -left-8 bottom-20 p-4 rounded-xl glass-card animate-float animation-delay-2000 hidden sm:block tilt-child"
                        data-depth="0.1"
					>
						<div class="flex items-center gap-3">
							<div class="w-10 h-10 rounded-lg bg-[#e11a21]/20 flex items-center justify-center text-[#e11a21]">
								<i class="fas fa-star text-xl"></i>
							</div>
							<div>
								<div class="text-xs text-gray-600">Projects</div>
								<div class="text-lg font-bold text-[#1b1b1b]">50+</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	/* Lightweight hero reveals */
	:global(.hero-reveal) {
		opacity: 0;
		transform: translateY(20px);
		transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
	}
	:global(.hero-image-reveal) {
		opacity: 0;
		transform: scale(0.95) rotate(5deg);
		transition: all 1.2s cubic-bezier(0.16, 1, 0.3, 1);
	}
	:global(.is-visible) {
		opacity: 1 !important;
		transform: translate(0, 0) scale(1) rotate(0deg) !important;
	}

	.glass-card {
		background: rgba(255, 255, 255, 0.03);
		backdrop-filter: blur(8px); /* Reduced blur for performance */
		border: 1px solid rgba(255, 255, 255, 0.05);
		box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
	}

	.animate-float {
		animation: float 6s ease-in-out infinite;
	}

	.animate-pulse-slow {
		animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
	}

	@keyframes float {
		0%, 100% { transform: translateY(0); }
		50% { transform: translateY(-20px); }
	}

	.animate-gradient-x {
		background-size: 200% 200%;
		animation: gradient-x 8s ease infinite;
	}

	@keyframes gradient-x {
		0%, 100% { background-position: 0% 50%; }
		50% { background-position: 100% 50%; }
	}

	.animate-blink {
		animation: blink 1s step-end infinite;
	}

	@keyframes blink {
		0%, 100% { opacity: 1; }
		50% { opacity: 0; }
	}
	
	.animate-pulse-slow {
		animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
	}

	@keyframes shine {
		100% { transform: translateX(100%); }
	}
	
	.group:hover .group-hover\:animate-shine {
		animation: shine 1.5s;
	}

</style>
