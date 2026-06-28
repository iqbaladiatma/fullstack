<script lang="ts">
	import { page } from '$app/state';
	let { data } = $props();

	const currentChapterIndex = $derived(data.allChapters.findIndex((c: any) => c.slug === data.chapter.slug));
	const nextChapter = $derived(data.allChapters[currentChapterIndex + 1]);
	const prevChapter = $derived(data.allChapters[currentChapterIndex - 1]);
</script>

<svelte:head>
	<title>{data.chapter.title} - {data.course.title}</title>
</svelte:head>

<div class="min-h-screen bg-gray-900 text-[#1b1b1b] font-sans flex flex-col">
	<!-- Header -->
	<header class="h-16 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-6 flex-shrink-0">
		<div class="flex items-center gap-4">
			<a href="/academy/course/{data.course.slug}" class="p-2 hover:bg-gray-700 rounded-xl transition-all">
				<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
				</svg>
			</a>
			<div>
				<h1 class="text-sm font-black uppercase tracking-widest text-gray-600">{data.course.title}</h1>
				<p class="text-lg font-bold truncate max-w-md">{data.chapter.title}</p>
			</div>
		</div>
		<div class="flex items-center gap-4">
			<span class="text-xs font-black bg-green-600 px-3 py-1 rounded-full">PRO</span>
		</div>
	</header>

	<div class="flex-1 flex overflow-hidden">
		<!-- Main Content -->
		<main class="flex-1 overflow-y-auto p-8">
			<div class="max-w-5xl mx-auto">
				<!-- Video Player Placeholder -->
				<div class="aspect-video bg-black rounded-3xl shadow-2xl overflow-hidden relative group mb-8 border border-gray-800">
					<div class="absolute inset-0 flex items-center justify-center">
						<div class="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer">
							<svg class="w-10 h-10 text-[#1b1b1b]" fill="currentColor" viewBox="0 0 20 20">
								<path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
							</svg>
						</div>
					</div>
					<div class="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
						<div class="flex items-center justify-between">
							<div class="flex items-center gap-4">
								<button class="p-2 hover:bg-[#fecf3a]/20 rounded-lg transition-all">
									<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
										<path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
									</svg>
								</button>
								<div class="h-1 w-64 bg-gray-200 rounded-full">
									<div class="h-full w-1/3 bg-green-500 rounded-full"></div>
								</div>
							</div>
							<div class="flex items-center gap-4">
								<button class="p-2 hover:bg-[#fecf3a]/20 rounded-lg transition-all">
									<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
									</svg>
								</button>
							</div>
						</div>
					</div>
				</div>

				<!-- Content Info -->
				<div class="space-y-6">
					<div class="flex justify-between items-start">
						<h2 class="text-3xl font-black">{data.chapter.title}</h2>
						<div class="flex gap-3">
							{#if prevChapter}
								<a
									href="/academy/course/{data.course.slug}/chapter/{prevChapter.slug}"
									class="px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-xl font-bold transition-all border border-gray-700"
								>
									Previous
								</a>
							{/if}
							{#if nextChapter}
								<a
									href="/academy/course/{data.course.slug}/chapter/{nextChapter.slug}"
									class="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-xl font-bold transition-all shadow-lg shadow-green-900/20"
								>
									Next Lesson
								</a>
							{/if}
						</div>
					</div>
					<div class="bg-gray-800/50 rounded-3xl p-8 border border-gray-700/50">
						<h3 class="text-sm font-black text-gray-600 uppercase tracking-widest mb-4">About this lesson</h3>
						<p class="text-gray-700 leading-relaxed text-lg">
							{data.chapter.description || 'No description available for this lesson.'}
						</p>
					</div>
				</div>
			</div>
		</main>

		<!-- Sidebar -->
		<aside class="w-96 bg-gray-800 border-l border-gray-700 flex flex-col flex-shrink-0">
			<div class="p-6 border-b border-gray-700">
				<h3 class="text-lg font-black">Course Content</h3>
				<p class="text-xs text-gray-600 font-bold uppercase tracking-widest mt-1">
					{data.allChapters.length} Lessons
				</p>
			</div>
			<div class="flex-1 overflow-y-auto">
				{#each data.allChapters as chapter, i}
					<a
						href="/academy/course/{data.course.slug}/chapter/{chapter.slug}"
						class="flex items-center gap-4 p-6 hover:bg-gray-700/50 transition-all border-b border-gray-700/30 {chapter.slug ===
						data.chapter.slug
							? 'bg-gray-700/50 border-l-4 border-l-green-500'
							: ''}"
					>
						<div
							class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 {chapter.slug ===
							data.chapter.slug
								? 'bg-green-500 text-[#1b1b1b]'
								: 'bg-gray-700 text-gray-600'}"
						>
							{#if chapter.slug === data.chapter.slug}
								<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
									<path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
								</svg>
							{:else}
								<span class="font-black text-sm">{i + 1}</span>
							{/if}
						</div>
						<div class="flex-1 min-w-0">
							<p
								class="font-bold text-sm truncate {chapter.slug === data.chapter.slug
									? 'text-[#1b1b1b]'
									: 'text-gray-700'}"
							>
								{chapter.title}
							</p>
							<p class="text-xs text-gray-600 font-bold mt-1">{chapter.duration || 0} min</p>
						</div>
					</a>
				{/each}
			</div>
		</aside>
	</div>
</div>
