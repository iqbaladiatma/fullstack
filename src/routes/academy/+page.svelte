<script lang="ts">
	let { data } = $props();

	let search = $state('');
	let levelFilter = $state('');

	let filteredCourses = $derived.by(() => {
		return data.courses.filter((course: any) => {
			const matchesSearch =
				course.title.toLowerCase().includes(search.toLowerCase()) ||
				course.description.toLowerCase().includes(search.toLowerCase());
			const matchesLevel = levelFilter === '' || course.level === levelFilter;
			return matchesSearch && matchesLevel;
		});
	});

	function getLevelBadgeColor(level: string) {
		switch (level) {
			case 'beginner':
				return 'bg-green-500/90 text-[#1b1b1b] shadow-green-500/20';
			case 'intermediate':
				return 'bg-yellow-500/90 text-[#1b1b1b] shadow-yellow-500/20';
			case 'advanced':
				return 'bg-red-500/90 text-[#1b1b1b] shadow-red-500/20';
			default:
				return 'bg-gray-500/90 text-[#1b1b1b]';
		}
	}
</script>

<svelte:head>
	<title>Academy - All Courses</title>
</svelte:head>

<div class="font-sans relative">
	<!-- Hero Section -->
	<div class="relative overflow-hidden bg-white/30 backdrop-blur-sm border-b border-black/10">
        <!-- Floating Elements specific to Hero -->
        <div class="absolute top-10 right-10 w-24 h-24 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-full blur-xl animate-pulse"></div>
        <div class="absolute bottom-10 left-10 w-32 h-32 bg-gradient-to-tr from-teal-400/20 to-green-400/20 rounded-full blur-xl animate-pulse" style="animation-delay: 1.5s"></div>

		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
			<div class="py-16 lg:py-24">
				<div class="text-center lg:text-left lg:flex lg:items-center lg:justify-between gap-12">
					<div class="lg:flex-1 space-y-8">
						<!-- Status Badge -->
						<div class="inline-flex items-center gap-3 px-4 py-2 bg-white/60 backdrop-blur-md rounded-full border border-white/40 shadow-sm hover:shadow-md transition-all duration-300 group cursor-default">
							<span class="flex h-3 w-3 relative">
                                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span class="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                            </span>
							<span class="text-gray-600 text-sm font-semibold group-hover:text-green-700 transition-colors">
                                {data.courses.length} Premium Courses Available
                            </span>
							{#if data.hasFreeAccess}
								<span class="bg-gradient-to-r from-[#e11a21] to-indigo-500 text-[#1b1b1b] text-xs font-bold px-2.5 py-0.5 rounded-full shadow-lg shadow-[#e11a21]/30">VIP MEMBER</span>
							{/if}
						</div>

						<h1 class="text-5xl lg:text-7xl font-black text-gray-900 leading-tight tracking-tight">
							Master Modern <br/>
                            <span class="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600 relative">
                                Web Development
                                <svg class="absolute w-full h-3 -bottom-1 left-0 text-green-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" stroke-width="8" fill="none" />
                                </svg>
                            </span>
						</h1>

						<p class="text-xl text-gray-600 max-w-2xl lg:max-w-xl mx-auto lg:mx-0 leading-relaxed">
							Elevate your coding skills with industry-standard courses. Learn by building real-world projects with expert guidance.
						</p>

                         <!-- Stats Section -->
                        <div class="grid grid-cols-3 gap-6 pt-4">
                            <div class="bg-[#1b1b1b] backdrop-blur-sm rounded-2xl p-4 border border-white/40 shadow-sm hover:shadow-md transition-all group">
                                <p class="text-3xl font-black text-gray-900 group-hover:text-green-600 transition-colors">10k+</p>
                                <p class="text-sm text-gray-600 font-semibold">Active Students</p>
                            </div>
                            <div class="bg-[#1b1b1b] backdrop-blur-sm rounded-2xl p-4 border border-white/40 shadow-sm hover:shadow-md transition-all group">
                                <p class="text-3xl font-black text-gray-900 group-hover:text-green-600 transition-colors">4.8</p>
                                <p class="text-sm text-gray-600 font-semibold">Course Rating</p>
                            </div>
                            <div class="bg-[#1b1b1b] backdrop-blur-sm rounded-2xl p-4 border border-white/40 shadow-sm hover:shadow-md transition-all group">
                                <p class="text-3xl font-black text-gray-900 group-hover:text-green-600 transition-colors">24/7</p>
                                <p class="text-sm text-gray-600 font-semibold">Mentor Support</p>
                            </div>
                        </div>

                        <!-- CTA Buttons -->
                        <div class="flex flex-col sm:flex-row items-center gap-4 pt-4">
                            <button
                                onclick={() => document.getElementById('search-section')?.scrollIntoView({ behavior: 'smooth' })}
                                class="px-8 py-4 bg-gray-900 text-[#1b1b1b] font-bold rounded-2xl hover:bg-black hover:scale-105 hover:shadow-xl hover:shadow-gray-900/20 transition-all duration-300 w-full sm:w-auto flex items-center justify-center gap-2"
                            >
                                <span>Start Learning</span>
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                            </button>
                             <a href="/academy/roadmap" class="px-8 py-4 bg-white text-gray-900 font-bold rounded-2xl border border-gray-200 hover:border-green-200 hover:bg-green-50 hover:text-green-700 transition-all duration-300 w-full sm:w-auto flex items-center justify-center gap-2">
                                <span>View Roadmap</span>
                            </a>
                        </div>
					</div>

                    <!-- Right Illustration/Composition -->
					<div class="hidden lg:block lg:flex-1 relative">
                        <div class="relative w-full aspect-square max-w-lg mx-auto">
                            <!-- Background blobb -->
                            <div class="absolute inset-0 bg-gradient-to-tr from-green-200 to-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
                            <div class="absolute top-0 -right-4 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
                            <div class="absolute -bottom-8 left-20 w-72 h-72 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
                            
                            <!-- Main Visual created with CSS/HTML elements instead of image to keep it lightweight -->
                            <div class="relative z-10 grid grid-cols-2 gap-4 rotate-3 hover:rotate-0 transition-transform duration-700 ease-out">
                                <div class="bg-white/80 backdrop-blur-xl p-6 rounded-3xl shadow-2xl shadow-green-900/10 border border-gray-2000 transform translate-y-8 flex flex-col justify-between h-48">
                                    <div class="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-green-600">
                                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                                    </div>
                                    <div>
                                        <div class="h-2 w-24 bg-gray-200 rounded-full mb-2"></div>
                                        <div class="h-2 w-16 bg-gray-200 rounded-full"></div>
                                    </div>
                                    <div class="flex items-center gap-2">
                                        <div class="flex -space-x-2">
                                            {#each [1,2,3] as i}
                                                <div class="w-8 h-8 rounded-full bg-gray-300 border-2 border-white"></div>
                                            {/each}
                                        </div>
                                        <span class="text-xs font-bold text-gray-600">+120</span>
                                    </div>
                                </div>
                                
                                <div class="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-3xl shadow-2xl shadow-gray-900/20 border border-gray-700 h-48 flex flex-col justify-between text-[#1b1b1b]">
                                    <div class="flex justify-between items-start">
                                        <div class="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                        </div>
                                        <span class="text-xs font-bold bg-green-500 px-2 py-1 rounded">PRO</span>
                                    </div>
                                    <div>
                                        <p class="font-bold text-lg">Full Stack</p>
                                        <p class="text-xs text-gray-600">Mastery Course</p>
                                    </div>
                                    <div class="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                                        <div class="bg-green-500 w-3/4 h-full"></div>
                                    </div>
                                </div>
                                
                                <div class="bg-white/90 backdrop-blur-xl p-6 rounded-3xl shadow-2xl shadow-green-900/5 border border-gray-2000 col-span-2 h-32 flex items-center gap-6">
                                     <div class="w-16 h-16 rounded-2xl bg-gradient-to-tr from-green-500 to-emerald-500 flex items-center justify-center text-[#1b1b1b] shadow-lg shadow-green-500/30">
                                         <span class="font-black text-2xl">JS</span>
                                     </div>
                                     <div class="flex-1">
                                         <p class="font-bold text-gray-900 text-lg">JavaScript Advanced</p>
                                         <p class="text-sm text-gray-600">Next Live Session in 2h</p>
                                     </div>
                                     <button class="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                                         <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                                     </button>
                                </div>
                            </div>
                        </div>
					</div>
				</div>
			</div>
		</div>
	</div>

	<!-- Search & Filter Section -->
	<div id="search-section" class="py-12 relative z-20 -mt-8">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="bg-white/80 backdrop-blur-xl rounded-[2.5rem] border border-gray-2000 p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-500 relative overflow-hidden group">
                <!-- Decorative Glow -->
                <div class="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

				<div class="text-center mb-10">
					<h2 class="text-3xl md:text-4xl font-black text-gray-900 mb-4 tracking-tight">
						Find Your Perfect Course
					</h2>
					<p class="text-lg text-gray-600 max-w-2xl mx-auto">
						Search through our extensive catalog of professional courses
					</p>
				</div>

				<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
					<div class="lg:col-span-8">
						<div class="relative group/input">
							<div class="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
								<svg class="h-6 w-6 text-gray-600 group-focus-within/input:text-green-600 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
								</svg>
							</div>
							<input
								type="text"
								bind:value={search}
								placeholder="What do you want to learn today?"
								class="w-full pl-16 pr-6 py-5 border-2 border-gray-100 rounded-2xl focus:ring-4 focus:ring-green-500/10 focus:border-green-500 bg-gray-50/50 focus:bg-white transition-all duration-300 text-lg font-medium placeholder-gray-400"
							/>
						</div>
					</div>

					<div class="lg:col-span-4">
						<div class="relative group/select">
							<select
								bind:value={levelFilter}
								class="w-full px-6 py-5 border-2 border-gray-100 rounded-2xl focus:ring-4 focus:ring-green-500/10 focus:border-green-500 bg-gray-50/50 focus:bg-white transition-all duration-300 text-lg font-medium appearance-none cursor-pointer text-gray-700"
							>
								<option value="">All Levels</option>
								{#each data.levels as level}
									<option value={level.value}>{level.label}</option>
								{/each}
							</select>
							<div class="absolute inset-y-0 right-0 pr-6 flex items-center pointer-events-none">
								<svg class="h-6 w-6 text-gray-600 group-focus-within/select:text-green-600 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
								</svg>
							</div>
						</div>
					</div>
				</div>

				<div class="pt-8 mt-4 flex items-center justify-center gap-3 flex-wrap">
					<span class="text-sm font-bold text-gray-600 uppercase tracking-wider mr-2">Popular:</span>
                    {#each ['Web Development', 'React', 'Svelte', 'Laravel'] as tag}
					    <button class="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:text-green-700 hover:border-green-200 hover:bg-green-50 hover:shadow-sm transition-all duration-300">
                            {tag}
                        </button>
                    {/each}
				</div>
			</div>
		</div>
	</div>

	<!-- Course Grid Section -->
	<div class="pb-24 pt-8">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
				{#each filteredCourses as course, index}
					<div
						class="group bg-white rounded-3xl shadow-sm hover:shadow-2xl hover:shadow-green-900/10 transition-all duration-500 overflow-hidden border border-gray-100 hover:border-green-100 hover:-translate-y-2 flex flex-col h-full relative"
                        style="animation-delay: {index * 100}ms"
					>
                        <!-- Image Container -->
						<div class="relative overflow-hidden aspect-[16/10]">
                            <div class="absolute inset-0 bg-gray-200 animate-pulse"></div>
							{#if course.thumbnail_url}
								<img src={course.thumbnail_url} alt={course.title} class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
							{:else}
								<div class="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-700">
									<svg class="w-12 h-12 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
								</div>
							{/if}
                            
                            <!-- Overlay Gradient -->
                            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>

                            <!-- Floating Badges -->
							<div class="absolute top-4 left-4 flex gap-2">
								<div class="{getLevelBadgeColor(course.level)} text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg backdrop-blur-md">
									{course.level.charAt(0).toUpperCase() + course.level.slice(1)}
								</div>
							</div>
                            
                            <!-- Play Button Overlay -->
                            <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-50 group-hover:scale-100">
                                <div class="w-14 h-14 bg-gray-200 backdrop-blur-md rounded-full flex items-center justify-center border border-gray-2000 text-[#1b1b1b] shadow-xl">
                                    <svg class="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                                </div>
                            </div>
						</div>

						<div class="p-6 md:p-8 flex flex-col flex-1">
                            <div class="mb-4">
                                <h3 class="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-green-600 transition-colors duration-300 leading-snug">
								    {course.title}
							    </h3>
                                <p class="text-gray-600 text-sm line-clamp-2 leading-relaxed">
								    {course.description}
							    </p>
                            </div>

							<div class="flex items-center gap-4 text-sm text-gray-600 mb-6 border-b border-gray-100 pb-6">
                                <div class="flex items-center gap-1.5">
                                    <svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                                    <span class="font-medium">{course.total_chapters || 0} Modules</span>
                                </div>
                                <div class="w-1 h-1 bg-gray-300 rounded-full"></div>
                                <div class="flex items-center gap-1.5">
                                    <svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
								    <span class="font-medium">{course.total_duration || 0}m</span>
                                </div>
							</div>

							<div class="flex items-center justify-between mt-auto">
								<div>
									{#if data.hasFreeAccess}
										<span class="inline-flex items-center gap-1.5 text-[#e11a21] font-bold bg-blue-50 px-3 py-1 rounded-lg border border-[#e11a21]">
											<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
											Unlocked
										</span>
									{:else if course.price_idr > 0}
                                        <div class="flex flex-col">
    										<span class="text-xs text-gray-600 font-medium line-through">Rp {(course.price_idr * 1.5).toLocaleString('id-ID')}</span>
                                            <span class="text-green-600 font-black text-lg">Rp {course.price_idr.toLocaleString('id-ID')}</span>
                                        </div>
									{:else}
										<span class="text-green-600 font-bold text-lg">Free Access</span>
									{/if}
								</div>

								<a
									href="/academy/course/{course.slug}"
									class="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gray-900 text-[#1b1b1b] hover:bg-green-600 hover:scale-110 hover:rotate-3 transition-all duration-300 shadow-lg shadow-gray-900/20"
								>
									<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
								</a>
							</div>
						</div>
					</div>
				{:else}
					<div class="col-span-full py-20">
						<div class="max-w-md mx-auto text-center">
							<div class="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                                <div class="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-20"></div>
								<svg class="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
								</svg>
							</div>
							<h3 class="text-2xl font-black text-gray-900 mb-3">No matching courses</h3>
							<p class="text-gray-600 leading-relaxed mb-8">
								We couldn't find any courses matching "{search}". Try adjusting your filters or search terms.
							</p>
                            <button onclick={() => {search = ''; levelFilter = '';}} class="px-6 py-3 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all">
                                Clear All Filters
                            </button>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</div>

<style>
    /* Add any specific non-tailwind animations here if strictly needed, 
       though app.css handle most. Just utility helpers */
	.line-clamp-2 {
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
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
    
    .animation-delay-4000 {
        animation-delay: 4s;
    }
</style>
