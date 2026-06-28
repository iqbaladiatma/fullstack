<script lang="ts">
	let { data } = $props();
	const { enrolledCoursesWithProgress, inProgressCourses, completedCourses, user } = data;
</script>

<svelte:head>
	<title>My Dashboard | Academy</title>
</svelte:head>

<div class="min-h-screen bg-gray-50 font-sans">
	<div class="bg-green-600 pb-32">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
			<h1 class="text-3xl font-bold text-[#1b1b1b] mb-2">My Dashboard</h1>
			<p class="text-green-100">Welcome back, {user.name}!</p>
		</div>
	</div>

	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24">
		<!-- Stats Overview -->
		<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
			<div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
				<div class="flex items-center gap-4">
					<div class="w-12 h-12 bg-[#e11a21] text-[#e11a21] rounded-lg flex items-center justify-center">
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
					</div>
					<div>
						<p class="text-sm text-gray-600 font-medium">Enrolled Courses</p>
						<p class="text-2xl font-bold text-gray-900">{enrolledCoursesWithProgress.length}</p>
					</div>
				</div>
			</div>
			<div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
				<div class="flex items-center gap-4">
					<div class="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-lg flex items-center justify-center">
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
					</div>
					<div>
						<p class="text-sm text-gray-600 font-medium">In Progress</p>
						<p class="text-2xl font-bold text-gray-900">{inProgressCourses.length}</p>
					</div>
				</div>
			</div>
			<div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
				<div class="flex items-center gap-4">
					<div class="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
					</div>
					<div>
						<p class="text-sm text-gray-600 font-medium">Completed</p>
						<p class="text-2xl font-bold text-gray-900">{completedCourses.length}</p>
					</div>
				</div>
			</div>
		</div>

		<!-- Course List -->
		<div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-12">
			<div class="p-6 border-b border-gray-100 flex items-center justify-between">
				<h2 class="text-lg font-bold text-gray-900">My Courses</h2>
			</div>
			
			{#if enrolledCoursesWithProgress.length > 0}
				<div class="divide-y divide-gray-100">
					{#each enrolledCoursesWithProgress as course}
						<div class="p-6 hover:bg-gray-50 transition-colors flex flex-col sm:flex-row gap-6">
							<div class="w-full sm:w-48 aspect-video bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
								{#if course.thumbnail_url}
									<img src={course.thumbnail_url} alt={course.title} class="w-full h-full object-cover" />
								{:else}
									<div class="w-full h-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
										<svg class="w-8 h-8 text-[#1b1b1b]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
									</div>
								{/if}
							</div>
							
							<div class="flex-1">
								<div class="flex items-start justify-between mb-2">
									<div>
										<h3 class="text-lg font-bold text-gray-900 mb-1">
											<a href="/academy/course/{course.slug}" class="hover:text-green-600 transition-colors">{course.title}</a>
										</h3>
										<p class="text-sm text-gray-600 mb-4 line-clamp-2">{course.description}</p>
									</div>
									<span class="text-xs font-medium px-2.5 py-0.5 rounded-full {course.progress === 100 ? 'bg-green-100 text-green-800' : 'bg-[#e11a21] text-[#e11a21]'}">
										{course.progress === 100 ? 'Completed' : 'In Progress'}
									</span>
								</div>

								<div class="space-y-2">
									<div class="flex items-center justify-between text-sm text-gray-600">
										<span>Progress</span>
										<span class="font-medium">{course.progress}%</span>
									</div>
									<div class="w-full bg-gray-200 rounded-full h-2">
										<div class="bg-green-500 h-2 rounded-full transition-all duration-500" style="width: {course.progress}%"></div>
									</div>
								</div>

								<div class="mt-4 flex justify-end">
									<a href="/academy/course/{course.slug}/learn" class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-[#1b1b1b] bg-green-600 hover:bg-green-700 transition-colors">
										{course.progress > 0 ? 'Continue Learning' : 'Start Course'}
									</a>
								</div>
							</div>
						</div>
					{/each}
				</div>
			{:else}
				<div class="p-12 text-center">
					<div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
						<svg class="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
					</div>
					<h3 class="text-lg font-medium text-gray-900 mb-2">You haven't enrolled in any courses yet</h3>
					<p class="text-gray-600 mb-6">Start your learning journey today!</p>
					<a href="/academy" class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-[#1b1b1b] bg-green-600 hover:bg-green-700 transition-colors">
						Browse Courses
					</a>
				</div>
			{/if}
		</div>
	</div>
</div>
