<script lang="ts">
	import { onMount } from 'svelte';
	import { t } from '$lib/i18n';
	let { data } = $props();

    onMount(() => {
        // Lightweight initialization
        setTimeout(() => {
            const bg = document.querySelector('.project-hero-bg');
            if (bg) bg.classList.add('is-visible');

            const reveals = document.querySelectorAll('.project-reveal');
            reveals.forEach((el, index) => {
                setTimeout(() => el.classList.add('is-visible'), index * 100);
            });

            const badges = document.querySelectorAll('.tech-badge');
            badges.forEach((el, index) => {
                setTimeout(() => el.classList.add('is-visible'), index * 50 + 200);
            });
        }, 100);
    });
</script>

<svelte:head>
	<title>{data.project.title} | Portfolio</title>
</svelte:head>

<div class="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] font-outfit relative overflow-x-hidden transition-colors duration-500">
    <!-- Immersive Background -->
    <div class="fixed inset-0 pointer-events-none z-0">
        <div class="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#e11a21]/10 rounded-full blur-[120px]"></div>
        <div class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-sky-600/10 rounded-full blur-[120px]"></div>
    </div>

    <!-- Project Hero -->
    <section class="project-hero relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
        <div class="project-hero-bg absolute inset-0 z-0">
            <img 
                src={data.project.thumbnail} 
                alt="" 
                class="w-full h-full object-cover opacity-40"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-[var(--bg-main)] via-[var(--bg-main)]/40 to-transparent"></div>
        </div>

        <div class="relative z-10 h-full max-w-7xl mx-auto px-4 flex flex-col justify-end pb-12 md:pb-24">
            <a
                href="/portfolio#portfolio"
                class="project-reveal inline-flex items-center text-[#e11a21] hover:text-sky-300 font-bold transition-all duration-300 mb-8 group text-sm self-start"
            >
                <div class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mr-3 group-hover:bg-[#e11a21] group-hover:text-[#e11a21]lack transition-all border border-black/5">
                    <svg class="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                    </svg>
                </div>
                {$t('nav.projects')}
            </a>

            <div class="project-reveal">
                {#if data.project.is_featured}
                    <span class="inline-flex items-center px-4 py-1.5 bg-yellow-500/10 text-yellow-500 text-xs font-bold rounded-full border border-yellow-500/20 mb-6 tracking-[0.2em] uppercase">
                        <span class="mr-2">★</span> Featured Project
                    </span>
                {/if}
                <h1 class="text-5xl md:text-7xl lg:text-8xl font-black text-[#1b1b1b] mb-8 leading-[0.9] tracking-tighter">
                    {#each data.project.title.split(' ') as word, i}
                        <span class="inline-block {i % 2 === 1 ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#e11a21] to-[#e11a21]' : ''}">
                            {word}&nbsp;
                        </span>
                    {/each}
                </h1>
            </div>
        </div>
    </section>

    <!-- Project Content -->
    <section class="relative z-10 -mt-12 md:-mt-20 pb-24">
        <div class="max-w-7xl mx-auto px-4">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <!-- Side Info -->
                <div class="lg:col-span-4 order-2 lg:order-1">
                    <div class="project-reveal sticky top-28 space-y-8">
                        <!-- Main Card -->
                        <div class="glass-tilt bg-gray-100 backdrop-blur-2xl rounded-3xl p-8 border border-black/5 shadow-2xl relative overflow-hidden group">
                           <div class="relative z-10">
                                <h3 class="text-sm font-bold text-[var(--text-muted)] uppercase tracking-widest mb-6">{$t('project.stack')}</h3>
                                <div class="flex flex-wrap gap-2 mb-10">
                                    {#each data.project.tech_stack as tech}
                                        <span class="tech-badge px-4 py-2 bg-gray-100 text-sky-300 text-sm font-medium rounded-xl border border-gray-200 hover:bg-[#e11a21]/20 transition-colors">
                                            {tech}
                                        </span>
                                    {/each}
                                </div>

                                <div class="space-y-4 pt-8 border-t border-gray-200">
                                    {#if data.project.demo_url && data.project.demo_url !== '#'}
                                        <a
                                            href={data.project.demo_url}
                                            target="_blank"
                                            class="btn-magnetic w-full group relative inline-flex items-center justify-center px-8 py-4 bg-white text-black font-bold rounded-2xl overflow-hidden transition-all duration-500 hover:scale-[1.02]"
                                        >
                                            <span class="relative z-10 flex items-center gap-2 text-lg">
                                                Live Preview
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                                            </span>
                                            <div class="absolute inset-0 bg-gradient-to-r from-[#e11a21] to-[#e11a21] translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                                        </a>
                                    {/if}

                                    {#if data.project.repo_url && data.project.repo_url !== '#'}
                                        <a
                                            href={data.project.repo_url}
                                            target="_blank"
                                            class="btn-magnetic w-full inline-flex items-center justify-center px-8 py-4 bg-gray-100 hover:bg-[#fecf3a]/10 text-[#1b1b1b] font-bold rounded-2xl border border-black/5 transition-all text-lg"
                                        >
                                            <i class="fab fa-github mr-3 scale-125"></i> Source Code
                                        </a>
                                    {/if}
                                    
                                    {#if data.project.demo_url === '#' && data.project.repo_url === '#'}
                                        <div class="p-4 bg-gray-100 rounded-2xl border border-gray-200 text-center text-gray-600 text-sm italic">
                                            This project is under private NDA or restricted access.
                                        </div>
                                    {/if}
                                </div>
                           </div>
                           
                           <!-- Decorative glow -->
                           <div class="absolute -bottom-20 -right-20 w-40 h-40 bg-[#e11a21]/20 blur-[60px] rounded-full group-hover:bg-[#e11a21]/30 transition-all duration-700"></div>
                        </div>

                        <!-- Stats/Meta (Optional) -->
                        <div class="project-reveal bg-gray-100 backdrop-blur-md rounded-3xl p-8 border border-black/5">
                            <div class="grid grid-cols-2 gap-y-8 gap-x-6">
                                <div>
                                    <p class="text-xs text-gray-600 uppercase font-bold tracking-widest mb-1">Role</p>
                                    <p class="text-[#1b1b1b] font-medium">{data.project.role || 'Lead Developer'}</p>
                                </div>
                                <div>
                                    <p class="text-xs text-gray-600 uppercase font-bold tracking-widest mb-1">Client</p>
                                    <p class="text-[#1b1b1b] font-medium">{data.project.client || 'Personal Project'}</p>
                                </div>
                                <div>
                                    <p class="text-xs text-gray-600 uppercase font-bold tracking-widest mb-1">Year</p>
                                    <p class="text-[#1b1b1b] font-medium">{data.project.year || '2024'}</p>
                                </div>
                                <div>
                                    <p class="text-xs text-gray-600 uppercase font-bold tracking-widest mb-1">Service</p>
                                    <p class="text-[#1b1b1b] font-medium">Digital Transformation</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Main Content -->
                <div class="lg:col-span-8 order-1 lg:order-2">
                    <div class="project-reveal bg-white/[0.02] backdrop-blur-xl rounded-[2.5rem] p-8 md:p-16 border border-gray-200 relative overflow-hidden group">
                        <div class="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
                            <svg class="w-24 h-24 text-[#1b1b1b]/10" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 13.1216 16 12.017 16C10.9124 16 10.017 16.8954 10.017 18V21M10.017 21H6C4.89543 21 4 20.1046 4 19V5C4 3.89543 4.89543 3 6 3H18C19.1046 3 20 3.89543 20 5V19C20 20.1046 19.1046 21 18 21H14.017ZM14 8H10V12H14V8Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </div>
                        
                        <h2 class="text-3xl md:text-4xl font-black text-[#1b1b1b] mb-12 flex items-center gap-4">
                            <span class="w-12 h-1 bg-gradient-to-r from-[#e11a21] to-[#e11a21] rounded-full"></span>
                            The Story
                        </h2>

                        <div class="prose prose-invert prose-lg prose-sky max-w-none text-gray-700 leading-relaxed font-light">
                            <div class="[&>p]:mb-10 [&>p:first-of-type]:text-xl [&>p:first-of-type]:text-[#1b1b1b] [&>p:first-of-type]:font-medium [&>h3]:text-2xl [&>h3]:font-black [&>h3]:text-[#1b1b1b] [&>h3]:mt-16 [&>h3]:mb-8 [&>ul]:space-y-4 [&>ul]:list-none [&>ul>li]:pl-8 [&>ul>li]:relative [&>ul>li:before]:content-[''] [&>ul>li:before]:absolute [&>ul>li:before]:left-0 [&>ul>li:before]:top-3 [&>ul>li:before]:w-2 [&>ul>li:before]:h-2 [&>ul>li:before]:bg-[#e11a21] [&>ul>li:before]:rounded-full">
                                {@html data.project.description}
                            </div>
                        </div>
                    </div>
                    
                    <!-- Showcase Image (Optional) -->
                    {#if data.project.thumbnail}
                         <div class="project-reveal mt-12 glass-tilt rounded-[2.5rem] overflow-hidden border border-black/5 shadow-3xl">
                             <img 
                                src={data.project.thumbnail} 
                                alt="Showcase" 
                                class="w-full h-auto tilt-child"
                                data-depth="0.05"
                             />
                         </div>
                    {/if}
                </div>
            </div>
        </div>
    </section>

    <!-- Project Navigation -->
    <section class="py-24 border-t border-gray-200">
        <div class="max-w-7xl mx-auto px-4 text-center">
            <h2 class="text-gray-600 font-bold uppercase tracking-[0.3em] mb-12">Next Discovery</h2>
            <a href="/portfolio#portfolio" class="inline-block text-4xl md:text-6xl font-black text-[#1b1b1b] hover:text-[#e11a21] transition-colors duration-500 group">
                Explore More Works
                <div class="h-2 w-0 group-hover:w-full bg-gradient-to-r from-[#e11a21] to-[#e11a21] transition-all duration-700 mx-auto mt-4 rounded-full"></div>
            </a>
        </div>
    </section>
</div>

<style>
    /* Lightweight revealing CSS */
    :global(.project-hero-bg) {
        transform: scale(1.05);
        opacity: 0;
        transition: all 1s cubic-bezier(0.16, 1, 0.3, 1);
    }
    :global(.project-reveal) {
        transform: translateY(30px);
        opacity: 0;
        transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    :global(.tech-badge) {
        transform: scale(0.8);
        opacity: 0;
        transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    :global(.is-visible) {
        transform: translate(0, 0) scale(1) !important;
        opacity: 1 !important;
    }

    :global(.prose h3) {
        color: white;
        font-weight: 700;
        margin-top: 3rem;
        margin-bottom: 1.5rem;
    }
    
    .shadow-3xl {
        box-shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.5);
    }
</style>


