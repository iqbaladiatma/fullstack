<script lang="ts">
	let { name = 'Iqbal Muhammad Adiatma' } = $props();
</script>

<section id="resume" class="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#020010] relative overflow-hidden font-outfit">
	<div class="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.05]"></div>
	
	<div class="max-w-7xl mx-auto relative z-10 reveal">
		<div class="bg-gradient-to-r from-[#e11a21]/40 to-[#e11a21]/40 backdrop-blur-3xl rounded-[3rem] p-8 md:p-12 border border-black/5 shadow-2xl relative overflow-hidden group">
			<!-- Glow effects -->
			<div class="absolute top-0 right-0 w-96 h-96 bg-[#e11a21]/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none group-hover:bg-[#e11a21]/30 transition-colors duration-500"></div>
			<div class="absolute bottom-0 left-0 w-96 h-96 bg-[#e11a21]/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none group-hover:bg-[#e11a21]/30 transition-colors duration-500"></div>

			<div class="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
				<div class="text-center md:text-left max-w-2xl">
					<h2 class="text-3xl md:text-5xl font-bold mb-6 text-[#1b1b1b]">
						Ready to <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#e11a21] to-[#e11a21]">Collaborate?</span>
					</h2>
					<p class="text-gray-700 text-lg mb-8 leading-relaxed">
						Check out my professional resume to see my full journey, qualifications, and what I can bring to your team.
					</p>
					
					<div class="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
						<a 
							href="/resume.pdf" 
							target="_blank" 
							class="px-8 py-4 bg-white text-black font-bold rounded-xl hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)] flex items-center justify-center gap-2 btn-magnetic"
						>
							<span>Download Resume</span>
							<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
						</a>
						<!-- <a href="#contact" class="px-8 py-4 bg-gray-100 text-[#1b1b1b] border border-black/5 rounded-xl hover:bg-[#fecf3a]/10 transition-colors flex items-center justify-center">
							Contact Me
						</a> -->
					</div>
				</div>

				<div class="relative group/resume perspective-1000 scroll-3d block">
					<!-- Resume Preview Image using Placeholder -->
					<!-- Use placeholder if no image -->
					<div class="relative w-64 h-80 bg-white rounded-lg shadow-2xl transform rotate-6 group-hover/resume:rotate-0 transition-all duration-500 border-4 border-gray-200 overflow-hidden flex items-center justify-center bg-gray-900 glass-tilt">
						<div class="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex flex-col items-center justify-center text-gray-600">
                            <span class="text-4xl mb-4 font-bold border-2 border-gray-600 rounded-full w-16 h-16 flex items-center justify-center">CV</span>
                            <span class="text-sm tracking-wider uppercase">Resume Preview</span>
                        </div>
						<div class="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] opacity-0 group-hover/resume:opacity-100 transition-opacity duration-300">
							<span class="text-[#1b1b1b] font-bold border-2 border-white px-4 py-2 rounded">PREVIEW</span>
						</div>
					</div>
					<!-- Deco elements -->
					<div class="absolute -top-4 -right-4 w-12 h-12 border-t-4 border-r-4 border-[#e11a21] rounded-tr-xl"></div>
					<div class="absolute -bottom-4 -left-4 w-12 h-12 border-b-4 border-l-4 border-[#e11a21] rounded-bl-xl"></div>
				</div>
			</div>
		</div>
	</div>
</section>
