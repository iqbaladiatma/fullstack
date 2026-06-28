<script lang="ts">
	let { data } = $props();
	const { stats, recentUsers } = data;
</script>

<svelte:head>
	<title>Dashboard | Admin</title>
</svelte:head>

<div>
	<h1 class="text-2xl font-bold text-gray-900 mb-6">Dashboard Overview</h1>

	<!-- Stats Grid -->
	<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
		<div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm font-medium text-gray-600">Total Users</p>
					<p class="text-3xl font-bold text-gray-900 mt-1">{stats.users}</p>
				</div>
				<div class="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-[#e11a21]">
					<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
				</div>
			</div>
		</div>

		<div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm font-medium text-gray-600">Active Courses</p>
					<p class="text-3xl font-bold text-gray-900 mt-1">{stats.courses}</p>
				</div>
				<div class="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center text-green-600">
					<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
				</div>
			</div>
		</div>

		<div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm font-medium text-gray-600">Projects</p>
					<p class="text-3xl font-bold text-gray-900 mt-1">{stats.projects}</p>
				</div>
				<div class="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-[#e11a21]">
					<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
				</div>
			</div>
		</div>

		<div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm font-medium text-gray-600">Total Orders</p>
					<p class="text-3xl font-bold text-gray-900 mt-1">{stats.orders}</p>
				</div>
				<div class="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center text-orange-600">
					<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
				</div>
			</div>
		</div>
	</div>

	<!-- Recent Users -->
	<div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
		<div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
			<h2 class="text-lg font-bold text-gray-900">Recent Users</h2>
			<a href="/admin/users" class="text-sm text-[#e11a21] hover:text-[#e11a21]lue-700 font-medium">View All</a>
		</div>
		<div class="overflow-x-auto">
			<table class="min-w-full divide-y divide-gray-200">
				<thead class="bg-gray-50">
					<tr>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Name</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Email</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Role</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Joined</th>
					</tr>
				</thead>
				<tbody class="bg-white divide-y divide-gray-200">
					{#each recentUsers as user}
						<tr>
							<td class="px-6 py-4 whitespace-nowrap">
								<div class="flex items-center">
									<div class="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
										{user.name.charAt(0).toUpperCase()}
									</div>
									<div class="ml-4">
										<div class="text-sm font-medium text-gray-900">{user.name}</div>
									</div>
								</div>
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.email}</td>
							<td class="px-6 py-4 whitespace-nowrap">
								<span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full {user.role === 'admin' ? 'bg-[#e11a21] text-[#e11a21]' : 'bg-green-100 text-green-800'}">
									{user.role}
								</span>
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{new Date(user.created_at).toLocaleDateString()}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</div>
