<script lang="ts">
	import { enhance } from '$app/forms';
	
	let { data, form } = $props();
	const { user } = data;
</script>

<svelte:head>
	<title>Edit Profile | Portfolio</title>
</svelte:head>

<div class="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
	<div class="max-w-3xl mx-auto space-y-8">
		<div>
			<h1 class="text-3xl font-bold text-gray-900">Profile Settings</h1>
			<p class="mt-2 text-gray-600">Manage your account information and security.</p>
		</div>

		<!-- Profile Info -->
		<div class="bg-white shadow rounded-lg overflow-hidden">
			<div class="px-4 py-5 sm:p-6">
				<h3 class="text-lg leading-6 font-medium text-gray-900">Personal Information</h3>
				<div class="mt-2 max-w-xl text-sm text-gray-600">
					<p>Update your personal details.</p>
				</div>
				<form action="?/updateProfile" method="POST" use:enhance class="mt-5 space-y-6">
					<div class="grid grid-cols-6 gap-6">
						<div class="col-span-6 sm:col-span-4">
							<label for="name" class="block text-sm font-medium text-gray-700">Full Name</label>
							<input type="text" name="name" id="name" value={user.name} class="mt-1 focus:ring-[#e11a21] focus:border-[#e11a21] block w-full shadow-sm sm:text-sm border-gray-300 rounded-md">
						</div>

						<div class="col-span-6 sm:col-span-4">
							<label for="email" class="block text-sm font-medium text-gray-700">Email address</label>
							<input type="email" name="email" id="email" value={user.email} class="mt-1 focus:ring-[#e11a21] focus:border-[#e11a21] block w-full shadow-sm sm:text-sm border-gray-300 rounded-md">
						</div>
					</div>
					
					{#if form?.success && form?.message === 'Profile updated successfully'}
						<div class="text-green-600 text-sm">{form.message}</div>
					{/if}
					{#if form?.error && !form?.message} <!-- Check if error belongs to this form roughly -->
						<div class="text-red-600 text-sm">{form.error}</div>
					{/if}

					<div class="flex justify-end">
						<button type="submit" class="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-[#1b1b1b] bg-[#e11a21] hover:bg-[#e11a21] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#e11a21]">
							Save Changes
						</button>
					</div>
				</form>
			</div>
		</div>

		<!-- Password -->
		<div class="bg-white shadow rounded-lg overflow-hidden">
			<div class="px-4 py-5 sm:p-6">
				<h3 class="text-lg leading-6 font-medium text-gray-900">Change Password</h3>
				<div class="mt-2 max-w-xl text-sm text-gray-600">
					<p>Ensure your account is using a long, random password to stay secure.</p>
				</div>
				<form action="?/updatePassword" method="POST" use:enhance class="mt-5 space-y-6">
					<div class="grid grid-cols-6 gap-6">
						<div class="col-span-6 sm:col-span-4">
							<label for="current_password" class="block text-sm font-medium text-gray-700">Current Password</label>
							<input type="password" name="current_password" id="current_password" class="mt-1 focus:ring-[#e11a21] focus:border-[#e11a21] block w-full shadow-sm sm:text-sm border-gray-300 rounded-md">
						</div>

						<div class="col-span-6 sm:col-span-4">
							<label for="new_password" class="block text-sm font-medium text-gray-700">New Password</label>
							<input type="password" name="new_password" id="new_password" class="mt-1 focus:ring-[#e11a21] focus:border-[#e11a21] block w-full shadow-sm sm:text-sm border-gray-300 rounded-md">
						</div>

						<div class="col-span-6 sm:col-span-4">
							<label for="confirm_password" class="block text-sm font-medium text-gray-700">Confirm Password</label>
							<input type="password" name="confirm_password" id="confirm_password" class="mt-1 focus:ring-[#e11a21] focus:border-[#e11a21] block w-full shadow-sm sm:text-sm border-gray-300 rounded-md">
						</div>
					</div>

					{#if form?.success && form?.message === 'Password updated successfully'}
						<div class="text-green-600 text-sm">{form.message}</div>
					{/if}
					{#if form?.error && form?.error.includes('password')}
						<div class="text-red-600 text-sm">{form.error}</div>
					{/if}

					<div class="flex justify-end">
						<button type="submit" class="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-[#1b1b1b] bg-[#e11a21] hover:bg-[#e11a21] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#e11a21]">
							Update Password
						</button>
					</div>
				</form>
			</div>
		</div>
	</div>
</div>
