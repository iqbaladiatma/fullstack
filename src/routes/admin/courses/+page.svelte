<script lang="ts">
	import { enhance } from '$app/forms';
	let { data } = $props();
	const { courses } = data;
</script>

<svelte:head>
	<title>Manage Courses | Admin</title>
</svelte:head>

<div>
	<div class="flex items-center justify-between mb-6">
		<h1 class="text-2xl font-bold text-gray-900">Manage Courses</h1>
		<a href="/admin/courses/new" class="bg-[#e11a21] text-[#1b1b1b] px-4 py-2 rounded-lg hover:bg-[#e11a21] transition-colors font-medium text-sm flex items-center gap-2">
			<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
			Add New Course
		</a>
	</div>

	<div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
		<div class="overflow-x-auto">
			<table class="min-w-full divide-y divide-gray-200">
				<thead class="bg-gray-50">
					<tr>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Course</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Price</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Level</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
						<th class="px-6 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
					</tr>
				</thead>
				<tbody class="bg-white divide-y divide-gray-200">
					{#each courses as course}
						<tr>
							<td class="px-6 py-4 whitespace-nowrap">
								<div class="flex items-center">
									<div class="h-10 w-10 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
										{#if course.thumbnail_url}
											<img class="h-10 w-10 object-cover" src={course.thumbnail_url} alt="" />
										{:else}
											<div class="h-full w-full flex items-center justify-center text-gray-600">
												<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
											</div>
										{/if}
									</div>
									<div class="ml-4">
										<div class="text-sm font-medium text-gray-900">{course.title}</div>
										<div class="text-xs text-gray-600">{course.slug}</div>
									</div>
								</div>
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
								{course.price_idr === 0 ? 'Free' : `Rp ${course.price_idr.toLocaleString('id-ID')}`}
							</td>
							<td class="px-6 py-4 whitespace-nowrap">
								<span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-[#e11a21] text-[#e11a21] capitalize">
									{course.level}
								</span>
							</td>
							<td class="px-6 py-4 whitespace-nowrap">
								<form action="?/toggleActive" method="POST" use:enhance>
									<input type="hidden" name="course_id" value={course.id}>
									<input type="hidden" name="is_active" value={!course.is_active}>
									<button type="submit" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full cursor-pointer {course.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}">
										{course.is_active ? 'Active' : 'Draft'}
									</button>
								</form>
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
								<a href="/admin/courses/{course.id}/edit" class="text-indigo-600 hover:text-indigo-900 mr-4">Edit</a>
								<form action="?/delete" method="POST" use:enhance class="inline-block">
									<input type="hidden" name="course_id" value={course.id}>
									<button
										type="submit"
										class="text-red-600 hover:text-red-900"
										onclick={() => confirm('Are you sure? This will delete all chapters and user progress associated with this course.')}
									>
										Delete
									</button>
								</form>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</div>
