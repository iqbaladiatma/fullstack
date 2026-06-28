<script lang="ts">
	import { enhance } from '$app/forms';
	
	let { data } = $props();
	const { course, chapters, isEnrolled, progress, user } = data;
</script>

<svelte:head>
	<title>{course.title} | Academy</title>
</svelte:head>

<div class="min-h-screen bg-gray-50 font-sans pb-12">
	<!-- Hero Section -->
	<div class="bg-gray-900 text-[#1b1b1b] relative overflow-hidden">
		<div class="absolute inset-0 opacity-20">
			{#if course.thumbnail_url}
				<img src={course.thumbnail_url} alt={course.title} class="w-full h-full object-cover blur-sm" />
			{/if}
			<div class="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
		</div>

		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
			<div class="lg:grid lg:grid-cols-3 lg:gap-12">
				<div class="lg:col-span-2">
					<div class="flex items-center gap-3 mb-4">
						<span class="bg-green-500 text-[#1b1b1b] text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wide">
							{course.level}
						</span>
						{#if isEnrolled}
							<span class="bg-[#e11a21] text-[#1b1b1b] text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wide flex items-center gap-1">
								<svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
								Enrolled
							</span>
						{/if}
					</div>

					<h1 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
						{course.title}
					</h1>

					<p class="text-gray-700 text-lg mb-8 leading-relaxed max-w-2xl">
						{course.description}
					</p>

					<div class="flex flex-wrap items-center gap-6 text-sm text-gray-600 mb-8">
						<div class="flex items-center gap-2">
							<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
							<span>{course.total_duration || 0} mins</span>
						</div>
						<div class="flex items-center gap-2">
							<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
							<span>{chapters.length} Chapters</span>
						</div>
						<div class="flex items-center gap-2">
							<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
							<span>{course.enrolled_count || 0} Students</span>
						</div>
					</div>

					{#if isEnrolled}
						<div class="bg-gray-800/50 rounded-xl p-6 border border-gray-700 backdrop-blur-sm">
							<div class="flex items-center justify-between mb-2">
								<span class="text-sm font-medium text-gray-700">Your Progress</span>
								<span class="text-sm font-bold text-[#1b1b1b]">{progress}%</span>
							</div>
							<div class="w-full bg-gray-700 rounded-full h-2.5">
								<div class="bg-green-500 h-2.5 rounded-full transition-all duration-500" style="width: {progress}%"></div>
							</div>
							<div class="mt-6">
								<a href="/academy/course/{course.slug}/learn" class="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-[#1b1b1b] bg-green-600 hover:bg-green-700 transition-colors w-full sm:w-auto">
									{progress > 0 ? 'Continue Learning' : 'Start Learning'}
								</a>
							</div>
						</div>
					{:else}
						<form action="?/enroll" method="POST" use:enhance>
							<button type="submit" class="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-xl text-[#1b1b1b] bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg hover:shadow-green-500/30 transition-all transform hover:-translate-y-1 w-full sm:w-auto">
								{#if course.price_idr === 0}
									Enroll for Free
								{:else}
									Enroll for Rp {course.price_idr.toLocaleString('id-ID')}
								{/if}
							</button>
						</form>
					{/if}
				</div>
			</div>
		</div>
	</div>

	<!-- Content Section -->
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
		<div class="lg:grid lg:grid-cols-3 lg:gap-8">
			<!-- Main Content -->
			<div class="lg:col-span-2 space-y-8">
				<!-- Curriculum -->
				<div class="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
					<div class="p-6 border-b border-gray-100">
						<h2 class="text-xl font-bold text-gray-900">Course Curriculum</h2>
					</div>
					<div class="divide-y divide-gray-100">
						{#each chapters as chapter, index}
							<div class="p-4 hover:bg-gray-50 transition-colors flex items-start gap-4">
								<div class="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 font-semibold text-sm">
									{index + 1}
								</div>
								<div class="flex-1">
									<h3 class="text-base font-medium text-gray-900 mb-1">{chapter.title}</h3>
									<p class="text-sm text-gray-600 line-clamp-2">{chapter.description || 'No description available.'}</p>
								</div>
								{#if isEnrolled}
									<div class="flex-shrink-0">
										{#if chapter.is_completed} <!-- You'd need to fetch this status per chapter -->
											<svg class="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
										{:else}
											<div class="w-6 h-6 rounded-full border-2 border-gray-300"></div>
										{/if}
									</div>
								{:else}
									<div class="flex-shrink-0 text-gray-600">
										<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
									</div>
								{/if}
							</div>
						{:else}
							<div class="p-8 text-center text-gray-600">
								No chapters available yet.
							</div>
						{/each}
					</div>
				</div>
			</div>

			<!-- Sidebar -->
			<div class="mt-8 lg:mt-0 space-y-6">
				<div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky top-8">
					<h3 class="text-lg font-bold text-gray-900 mb-4">What you'll learn</h3>
					<ul class="space-y-3">
						<!-- Mock data for learning points -->
						<li class="flex items-start gap-3 text-gray-600 text-sm">
							<svg class="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
							<span>Master the core concepts of the subject</span>
						</li>
						<li class="flex items-start gap-3 text-gray-600 text-sm">
							<svg class="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
							<span>Build real-world projects</span>
						</li>
						<li class="flex items-start gap-3 text-gray-600 text-sm">
							<svg class="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
							<span>Best practices and industry standards</span>
						</li>
					</ul>
				</div>
			</div>
		</div>
	</div>
</div>
