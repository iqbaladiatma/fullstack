<script lang="ts">
	import { t } from '$lib/i18n';
	let { projects = [], featuredProjects = [] } = $props();

	let searchQuery = $state('');
	let selectedCategory = $state('All');

	const categories = ['All', 'Web', 'Mobile', 'UI/UX'];

	let filteredProjects = $derived(
		(projects || []).filter((p: any) => {
			const matchesSearch =
				p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
				p.description.toLowerCase().includes(searchQuery.toLowerCase());
			const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
			return matchesSearch && matchesCategory;
		})
	);

	let selectedProject = $state<any>(null);
	let isQuickViewOpen = $state(false);

	function openQuickView(project: any) {
		selectedProject = project;
		isQuickViewOpen = true;
	}

	function closeQuickView() {
		isQuickViewOpen = false;
		setTimeout(() => (selectedProject = null), 300);
	}
</script>

<section
	id="portfolio"
	class="py-20 sm:py-32 bg-[var(--bg-main)] text-[var(--text-main)] relative overflow-hidden font-outfit transition-colors duration-300"
>
	<!-- Decorative Background -->
	<div class="absolute inset-0 pointer-events-none opacity-20">
		<div class="absolute top-0 right-0 w-[500px] h-[500px] bg-[#e11a21]/10 blur-[120px] rounded-full"></div>
		<div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#e11a21]/10 blur-[120px] rounded-full"></div>
	</div>

	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
		<!-- Header -->
		<div class="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 sm:mb-24">
			<div class="reveal">
				<span class="text-[#e11a21] font-medium tracking-wider uppercase text-sm mb-3 block"
					>Portfolio</span
				>
				<h2 class="text-4xl sm:text-5xl md:text-6xl font-bold text-[var(--text-main)] mb-6">
					Selected <span
						class="text-transparent bg-clip-text bg-gradient-to-r from-[#e11a21] to-[#e11a21]"
						>Inovations</span
					>
				</h2>
				<div class="w-24 h-1.5 bg-gradient-to-r from-[#e11a21] to-[#e11a21] rounded-full"></div>
			</div>

			<!-- Search & Filter -->
			<div class="flex flex-col sm:flex-row gap-4 reveal">
				<div class="relative group">
					<input
						type="text"
						bind:value={searchQuery}
						placeholder={$t('project.search_placeholder')}
						class="w-full sm:w-80 px-6 py-4 bg-[var(--bg-card)]/80 backdrop-blur-xl rounded-2xl border border-[var(--border-main)] focus:border-[#e11a21] outline-none transition-all pl-12 shadow-xl"
					/>
					<svg
						class="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-[#e11a21] transition-colors"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						><path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
						></path></svg
					>
				</div>
			</div>
		</div>

		<!-- Featured Projects Section -->
		{#if featuredProjects.length > 0 && searchQuery === '' && selectedCategory === 'All'}
			<div class="mb-24">
				<h3 class="text-2xl font-bold text-[var(--text-main)] mb-10 flex items-center gap-3 reveal">
					<span class="text-yellow-400 animate-pulse">★</span> {$t('project.featured')}
				</h3>

				<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{#each featuredProjects as project}
						<div class="group relative bg-[var(--bg-card)] rounded-3xl overflow-hidden border border-[var(--border-main)] hover:border-[#e11a21]/30 transition-all duration-500 hover:-translate-y-2 shadow-2xl reveal">
							{#if project.thumbnail}
								<div class="aspect-video overflow-hidden relative">
									<div class="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] via-transparent to-transparent opacity-60 z-10 transition-opacity duration-300"></div>
									<img
										src={project.thumbnail}
										alt={project.title}
										class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
									/>
									
									<!-- Hover Overlay Actions -->
									<div class="absolute inset-x-0 bottom-0 p-6 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
										<h4 class="text-xl font-bold text-[#1b1b1b] mb-2 leading-tight">{project.title}</h4>
										<div class="flex items-center gap-4">
											<button 
                                                onclick={() => openQuickView(project)}
                                                class="p-4 bg-white/10 rounded-full text-[#1b1b1b] hover:bg-[#e11a21] hover:text-[#e11a21]lack transition-all transform hover:scale-110 active:scale-90" 
                                                aria-label="Quick View"
                                            >
												<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
											</button>
											<a href="/portfolio/project/{project.slug}" class="p-4 bg-white/10 rounded-full text-[#1b1b1b] hover:bg-[#e11a21] hover:text-[#e11a21]lack transition-all transform hover:scale-110 active:scale-90" aria-label="View Details">
												<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
											</a>
										</div>
									</div>
								</div>
							{/if}

							<div class="p-8 relative z-10">
								<h3 class="text-xl font-bold text-[var(--text-main)] mb-4 group-hover:text-[#e11a21] transition-colors">
									{project.title}
								</h3>

								<p class="text-[var(--text-muted)] mb-6 line-clamp-2 text-sm leading-relaxed">
									{project.description.replace(/<[^>]*>/g, '').substring(0, 100)}...
								</p>

								{#if project.tech_stack}
									<div class="flex flex-wrap gap-2">
										{#each project.tech_stack.slice(0, 3) as tech}
											<span class="px-3 py-1 bg-[var(--bg-main)] text-sky-300 text-xs font-medium rounded-full border border-[var(--border-main)]">
												{tech}
											</span>
										{/each}
										{#if project.tech_stack.length > 3}
											<span class="px-3 py-1 bg-[var(--bg-main)] text-[var(--text-muted)] text-xs rounded-full border border-[var(--border-main)]">
												+{project.tech_stack.length - 3}
											</span>
										{/if}
									</div>
								{/if}
							</div>
						</div>
					{/each}
				</div>
			</div>
		{/if}

		<!-- All Projects Section -->
		<div>
			<h3 class="text-2xl font-bold text-[var(--text-main)] mb-10 border-l-4 border-[#e11a21] pl-4 reveal">
				{featuredProjects.length > 0 ? $t('project.all') : $t('nav.projects')}
			</h3>

			{#if filteredProjects.length > 0}
				<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{#each filteredProjects as project}
						<div class="group bg-[var(--bg-card)] rounded-3xl overflow-hidden border border-[var(--border-main)] hover:border-[#e11a21]/30 transition-all duration-300 hover:shadow-xl hover:shadow-[#e11a21]/5 reveal">
							<div class="flex flex-col h-full">
								{#if project.thumbnail}
									<div class="aspect-video overflow-hidden relative">
										<img
											src={project.thumbnail}
											alt={project.title}
											class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
										/>
										<div class="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[var(--bg-card)] to-transparent z-10 transition-colors">
											<div class="flex gap-2">
												{#each project.tech_stack.slice(0, 2) as tech}
													<span class="text-[10px] uppercase tracking-wider font-bold text-[#e11a21] bg-[#e11a21]/10 px-2 py-0.5 rounded">
														{tech}
													</span>
												{/each}
											</div>
										</div>
									</div>
								{/if}

								<div class="p-6 flex flex-col flex-grow">
									<h4 class="text-lg font-bold text-[var(--text-main)] mb-3 group-hover:text-[#e11a21] transition-colors flex items-center justify-between">
										{project.title}
										<svg class="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
									</h4>
									<p class="text-[var(--text-muted)] text-xs line-clamp-2 mb-6 leading-relaxed">
										{project.description.replace(/<[^>]*>/g, '').substring(0, 80)}...
									</p>
									<div class="mt-auto pt-4 border-t border-[var(--border-main)] flex items-center justify-between gap-4">
										<button 
                                            onclick={() => openQuickView(project)}
                                            class="text-xs font-bold text-[var(--text-muted)] hover:text-[#e11a21] transition-colors"
                                        >
											{$t('project.quick_view')}
										</button>
										<a href="/portfolio/project/{project.slug}" class="text-xs font-bold text-[var(--text-main)] underline decoration-[#e11a21]/30 underline-offset-4 hover:decoration-[#e11a21] transition-all">
											{$t('project.full_case')}
										</a>
									</div>
								</div>
							</div>
						</div>
					{/each}
				</div>
			{:else}
				<div class="text-center py-20 bg-[var(--bg-card)]/30 rounded-3xl border border-[var(--border-main)] border-dashed reveal">
					<div class="w-16 h-16 bg-[var(--bg-main)] rounded-full flex items-center justify-center mx-auto mb-6 text-gray-600">
						<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
					</div>
					<h3 class="text-xl font-bold text-[var(--text-main)] mb-2">No projects found</h3>
					<p class="text-[var(--text-muted)]">Try adjusting your search query.</p>
				</div>
			{/if}
		</div>
	</div>

	<!-- Quick View Modal -->
	{#if isQuickViewOpen && selectedProject}
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div 
            class="fixed inset-0 z-[1100] flex items-center justify-center p-4 sm:p-6"
            onclick={closeQuickView}
        >
			<!-- svelte-ignore a11y_click_events_have_key_events -->
			<!-- svelte-ignore a11y_no_static_element_interactions -->
			<div class="absolute inset-0 bg-[var(--bg-main)]/90 backdrop-blur-xl"></div>
			
			<div 
                class="relative bg-[var(--bg-card)] w-full max-w-4xl max-h-[90vh] rounded-[2rem] overflow-hidden border border-[var(--border-main)] shadow-2xl flex flex-col md:flex-row"
                onclick={(e) => e.stopPropagation()}
            >
				<button 
					onclick={closeQuickView}
					class="absolute top-6 right-6 z-30 p-3 bg-black/50 text-[#1b1b1b] rounded-full hover:bg-[#fecf3a] hover:text-[#e11a21]lack transition-all"
				>
					<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
				</button>

				<div class="md:w-1/2 h-64 md:h-auto relative bg-gray-900">
					{#if selectedProject.thumbnail}
						<img src={selectedProject.thumbnail} alt={selectedProject.title} class="w-full h-full object-cover" />
					{/if}
				</div>

				<div class="md:w-1/2 p-8 sm:p-12 overflow-y-auto">
					<div class="flex items-center gap-2 mb-4">
						<span class="px-3 py-1 bg-[#e11a21]/10 text-[#e11a21] text-[10px] font-bold uppercase rounded-full tracking-widest border border-[#e11a21]/20">
							{selectedProject.category}
						</span>
					</div>
					<h3 class="text-3xl font-bold text-[var(--text-main)] mb-6 leading-tight">{selectedProject.title}</h3>
					<p class="text-[var(--text-muted)] mb-8 leading-relaxed">
						{selectedProject.description.replace(/<[^>]*>/g, '').substring(0, 200)}...
					</p>

					<div class="space-y-8 mb-10">
						<div>
							<h4 class="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-4">{$t('project.stack')}</h4>
							<div class="flex flex-wrap gap-2">
								{#each selectedProject.tech_stack as tech}
									<span class="px-3 py-1.5 bg-[var(--bg-main)] border border-[var(--border-main)] text-[var(--text-main)] text-xs rounded-lg">{tech}</span>
								{/each}
							</div>
						</div>
					</div>

					<div class="flex flex-wrap gap-4 mt-auto">
						<a href="/portfolio/project/{selectedProject.slug}" class="flex-1 py-4 bg-gradient-to-r from-[#e11a21] to-sky-600 text-[#1b1b1b] text-center font-bold rounded-xl hover:shadow-lg hover:shadow-[#e11a21]/20 transition-all">
							View Case Study
						</a>
						{#if selectedProject.links?.live}
							<a href={selectedProject.links.live} target="_blank" class="px-6 py-4 bg-[var(--bg-main)] text-[var(--text-main)] font-bold rounded-xl border border-[var(--border-main)] hover:bg-[var(--bg-card)] transition-all flex items-center gap-2">
								<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
								Demo
							</a>
						{/if}
					</div>
				</div>
			</div>
		</div>
	{/if}
</section>
