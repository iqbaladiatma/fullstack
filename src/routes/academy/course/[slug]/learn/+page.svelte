<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/stores';

	let { data } = $props();
	const { course, chapters, completedChapterIds } = data;

	let activeChapterId = $state(chapters.length > 0 ? chapters[0].id : null);
	
	// Handle active chapter selection from URL or default
	// In a real app, we might want to deep link to a chapter ID
	
	let activeChapter = $derived(chapters.find((c: any) => c.id === activeChapterId) || chapters[0]);

	function selectChapter(id: number) {
		activeChapterId = id;
		// Scroll to top of content
		document.getElementById('content-area')?.scrollTo(0, 0);
	}
</script>

<svelte:head>
	<title>{activeChapter?.title || course.title} | Learning</title>
</svelte:head>

<div class="flex h-screen bg-gray-100 font-sans overflow-hidden">
	<!-- Sidebar -->
	<div class="w-80 bg-white border-r border-gray-200 flex flex-col flex-shrink-0 z-20">
		<div class="p-4 border-b border-gray-200 bg-gray-50">
			<a href="/academy/my-dashboard" class="flex items-center text-sm text-gray-600 hover:text-gray-900 mb-3">
				<svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
				Back to Dashboard
			</a>
			<h2 class="font-bold text-gray-900 leading-tight">{course.title}</h2>
			<div class="mt-2 w-full bg-gray-200 rounded-full h-1.5">
				<div class="bg-green-500 h-1.5 rounded-full transition-all duration-500" style="width: {(completedChapterIds.size / chapters.length) * 100}%"></div>
			</div>
			<p class="text-xs text-gray-600 mt-1">{completedChapterIds.size} of {chapters.length} completed</p>
		</div>

		<div class="flex-1 overflow-y-auto">
			{#each chapters as chapter, index}
				<button
					onclick={() => selectChapter(chapter.id)}
					class="w-full text-left p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors flex gap-3 group {activeChapterId === chapter.id ? 'bg-blue-50 border-l-4 border-l-[#e11a21]' : 'border-l-4 border-l-transparent'}"
				>
					<div class="flex-shrink-0 mt-0.5">
						{#if completedChapterIds.has(chapter.id)}
							<svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
						{:else if activeChapterId === chapter.id}
							<div class="w-5 h-5 rounded-full border-2 border-[#e11a21] flex items-center justify-center">
								<div class="w-2 h-2 bg-[#e11a21] rounded-full"></div>
							</div>
						{:else}
							<div class="w-5 h-5 rounded-full border-2 border-gray-300 group-hover:border-gray-400"></div>
						{/if}
					</div>
					<div>
						<p class="text-xs text-gray-600 mb-0.5">Chapter {index + 1}</p>
						<h3 class="text-sm font-medium {activeChapterId === chapter.id ? 'text-[#e11a21]' : 'text-gray-700'}">{chapter.title}</h3>
						<p class="text-xs text-gray-600 mt-1">{chapter.duration || '10 min'}</p>
					</div>
				</button>
			{/each}
		</div>
	</div>

	<!-- Main Content -->
	<div class="flex-1 flex flex-col h-full overflow-hidden relative" id="content-area">
		{#if activeChapter}
			<div class="flex-1 overflow-y-auto bg-gray-100">
				<div class="max-w-4xl mx-auto p-6 md:p-8">
					<!-- Video Player Placeholder -->
					<div class="bg-black rounded-xl shadow-lg overflow-hidden aspect-video mb-8 relative group">
						{#if activeChapter.video_url}
							<!-- In a real app, embed YouTube/Vimeo/VideoJS here -->
							<div class="absolute inset-0 flex items-center justify-center bg-gray-900">
								<p class="text-[#1b1b1b]">Video Player: {activeChapter.video_url}</p>
							</div>
						{:else}
							<div class="absolute inset-0 flex items-center justify-center bg-gray-800">
								<div class="text-center">
									<svg class="w-16 h-16 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
									<p class="text-gray-600">No video content available for this chapter.</p>
								</div>
							</div>
						{/if}
					</div>

					<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8 mb-8">
						<div class="flex items-start justify-between mb-6">
							<div>
								<h1 class="text-2xl font-bold text-gray-900 mb-2">{activeChapter.title}</h1>
								<p class="text-gray-600">{activeChapter.description || 'No description available.'}</p>
							</div>
							
							<form action="?/toggleComplete" method="POST" use:enhance>
								<input type="hidden" name="chapter_id" value={activeChapter.id}>
								<input type="hidden" name="is_completed" value={!completedChapterIds.has(activeChapter.id)}>
								<button
									type="submit"
									class="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors {completedChapterIds.has(activeChapter.id) ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}"
								>
									{#if completedChapterIds.has(activeChapter.id)}
										<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
										<span>Completed</span>
									{:else}
										<div class="w-5 h-5 rounded-full border-2 border-gray-400"></div>
										<span>Mark as Complete</span>
									{/if}
								</button>
							</form>
						</div>

						<div class="prose max-w-none text-gray-700">
							<h3 class="text-lg font-semibold text-gray-900 mb-3">Lesson Notes</h3>
							<p>
								{activeChapter.content || 'No additional notes for this lesson.'}
							</p>
						</div>
					</div>

					<!-- Navigation Buttons -->
					<div class="flex justify-between items-center">
						<button
							disabled={chapters.indexOf(activeChapter) === 0}
							onclick={() => selectChapter(chapters[chapters.indexOf(activeChapter) - 1].id)}
							class="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
						>
							Previous Lesson
						</button>
						<button
							disabled={chapters.indexOf(activeChapter) === chapters.length - 1}
							onclick={() => selectChapter(chapters[chapters.indexOf(activeChapter) + 1].id)}
							class="px-4 py-2 bg-[#e11a21] border border-transparent rounded-lg text-sm font-medium text-[#1b1b1b] hover:bg-[#e11a21] disabled:opacity-50 disabled:cursor-not-allowed"
						>
							Next Lesson
						</button>
					</div>
				</div>
			</div>
		{:else}
			<div class="flex-1 flex items-center justify-center bg-gray-50">
				<div class="text-center">
					<p class="text-gray-600">Select a chapter to start learning.</p>
				</div>
			</div>
		{/if}
	</div>
</div>
