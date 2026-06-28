<script lang="ts">
	import { enhance } from '$app/forms';
	let { data } = $props();
	const { users } = data;
</script>

<svelte:head>
	<title>Manage Users | Admin</title>
</svelte:head>

<div>
	<div class="flex items-center justify-between mb-6">
		<h1 class="text-2xl font-bold text-gray-900">Manage Users</h1>
		<div class="text-sm text-gray-600">
			Total Users: <span class="font-bold text-gray-900">{users.length}</span>
		</div>
	</div>

	<div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
		<div class="overflow-x-auto">
			<table class="min-w-full divide-y divide-gray-200">
				<thead class="bg-gray-50">
					<tr>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">User</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Role</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Joined</th>
						<th class="px-6 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
					</tr>
				</thead>
				<tbody class="bg-white divide-y divide-gray-200">
					{#each users as user}
						<tr>
							<td class="px-6 py-4 whitespace-nowrap">
								<div class="flex items-center">
									<div class="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-bold text-gray-600">
										{user.name.charAt(0).toUpperCase()}
									</div>
									<div class="ml-4">
										<div class="text-sm font-medium text-gray-900">{user.name}</div>
										<div class="text-sm text-gray-600">{user.email}</div>
									</div>
								</div>
							</td>
							<td class="px-6 py-4 whitespace-nowrap">
								<form action="?/updateRole" method="POST" use:enhance>
									<input type="hidden" name="user_id" value={user.id}>
									<select
										name="role"
										onchange={(e) => e.currentTarget.form?.requestSubmit()}
										class="text-xs font-semibold rounded-full px-2 py-1 border-0 focus:ring-2 focus:ring-[#e11a21] cursor-pointer {user.role === 'admin' ? 'bg-[#e11a21] text-[#e11a21]' : 'bg-green-100 text-green-800'}"
									>
										<option value="user" selected={user.role === 'user'}>User</option>
										<option value="admin" selected={user.role === 'admin'}>Admin</option>
									</select>
								</form>
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
								{new Date(user.created_at).toLocaleDateString()}
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
								<form action="?/deleteUser" method="POST" use:enhance class="inline-block">
									<input type="hidden" name="user_id" value={user.id}>
									<button
										type="submit"
										class="text-red-600 hover:text-red-900 ml-4"
										onclick={() => confirm('Are you sure you want to delete this user?')}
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
