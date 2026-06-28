<script lang="ts">
	import { enhance } from '$app/forms';

	let { data } = $props();
	let loading = $state(false);
</script>

<svelte:head>
	<title>Profile - Iqbal World</title>
</svelte:head>

<div class="min-h-screen bg-gray-50 pt-28 pb-12 font-sans">
	<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
			<!-- Sidebar -->
			<div class="lg:col-span-1 space-y-6">
				<div class="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 text-center">
					<div
						class="w-32 h-32 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl border-4 border-white"
					>
						<span class="text-[#1b1b1b] font-black text-4xl">IA</span>
					</div>
					<h2 class="text-2xl font-black text-gray-900">{data.user.name}</h2>
					<p class="text-gray-600 font-bold text-sm mt-1">{data.user.email}</p>
					<div class="mt-6 pt-6 border-t border-gray-100">
						<p class="text-xs text-gray-600 font-black uppercase tracking-widest">Member Since</p>
						<p class="text-sm font-bold text-gray-900 mt-1">
							{new Date(data.user.joined_at).toLocaleDateString('id-ID', {
								month: 'long',
								year: 'numeric'
							})}
						</p>
					</div>
				</div>

				<div class="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
					<div class="p-4 space-y-1">
						<a
							href="/profile"
							class="flex items-center gap-3 px-4 py-3 bg-blue-50 text-[#e11a21] rounded-2xl font-black text-sm"
						>
							<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
								/>
							</svg>
							Personal Info
						</a>
						<a
							href="/store/orders"
							class="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-2xl font-bold text-sm transition-all"
						>
							<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M16 11V7a4 4 0 00-8 0v4M8 11v6a2 2 0 002 2h4a2 2 0 002-2v-6M8 11h8"
								/>
							</svg>
							Order History
						</a>
						<a
							href="/academy/my-dashboard"
							class="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-2xl font-bold text-sm transition-all"
						>
							<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
								/>
							</svg>
							My Courses
						</a>
					</div>
				</div>
			</div>

			<!-- Main -->
			<div class="lg:col-span-2">
				<div class="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
					<div class="p-8 border-b border-gray-50 bg-gray-50/50">
						<h3 class="text-2xl font-black text-gray-900">Personal Information</h3>
						<p class="text-gray-600 font-bold text-sm">Update your profile details and bio</p>
					</div>

					<form
						method="POST"
						action="?/update"
						use:enhance={() => {
							loading = true;
							return async ({ update }) => {
								loading = false;
								update();
							};
						}}
						class="p-8 space-y-6"
					>
						<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
							<div>
								<label for="name" class="block text-sm font-black text-gray-700 mb-2 uppercase tracking-widest"
									>Full Name</label
								>
								<input
									type="text"
									id="name"
									name="name"
									value={data.user.name}
									class="w-full px-5 py-3 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-[#e11a21]/10 outline-none transition-all font-bold"
								/>
							</div>
							<div>
								<label for="email" class="block text-sm font-black text-gray-700 mb-2 uppercase tracking-widest"
									>Email Address</label
								>
								<input
									type="email"
									id="email"
									name="email"
									value={data.user.email}
									class="w-full px-5 py-3 rounded-2xl border border-gray-200 bg-gray-50 text-gray-600 cursor-not-allowed font-bold"
									readonly
								/>
							</div>
						</div>

						<div>
							<label for="bio" class="block text-sm font-black text-gray-700 mb-2 uppercase tracking-widest"
								>Bio</label
							>
							<textarea
								id="bio"
								name="bio"
								rows="4"
								class="w-full px-5 py-3 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-[#e11a21]/10 outline-none transition-all font-bold"
								placeholder="Tell us about yourself..."
							>{data.user.bio}</textarea>
						</div>

						<div class="pt-6 border-t border-gray-50 flex justify-end">
							<button
								type="submit"
								disabled={loading}
								class="px-10 py-4 bg-gray-900 text-[#1b1b1b] font-black rounded-2xl hover:bg-gray-800 transition-all shadow-xl shadow-gray-200 flex items-center gap-2"
							>
								{#if loading}
									<svg class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
										<circle
											class="opacity-25"
											cx="12"
											cy="12"
											r="10"
											stroke="currentColor"
											stroke-width="4"
										></circle>
										<path
											class="opacity-75"
											fill="currentColor"
											d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
										></path>
									</svg>
									<span>Saving...</span>
								{:else}
									<span>Save Changes</span>
								{/if}
							</button>
						</div>
					</form>
				</div>
			</div>
		</div>
	</div>
</div>
