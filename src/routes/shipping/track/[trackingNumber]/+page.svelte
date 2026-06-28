<script lang="ts">
	let { data } = $props();

	const statuses = ['pending', 'shipped', 'delivered'];
	const currentIndex = $derived(statuses.indexOf(data.tracking.status));

	function getStatusClass(status: string) {
		switch (status) {
			case 'delivered':
				return 'bg-green-100 text-green-800 border-green-200';
			case 'shipped':
				return 'bg-[#e11a21] text-[#e11a21] border-[#e11a21]';
			case 'pending':
				return 'bg-yellow-100 text-yellow-800 border-yellow-200';
			default:
				return 'bg-gray-100 text-gray-800 border-gray-200';
		}
	}
</script>

<svelte:head>
	<title>Track Shipment - {data.tracking.tracking_number}</title>
</svelte:head>

<div class="min-h-screen bg-gray-50 pt-28 pb-12 font-sans">
	<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
			<div class="p-8 border-b border-gray-50 bg-gray-50/50">
				<h1 class="text-3xl font-black text-gray-900">Shipment Tracking</h1>
				<p class="text-gray-600 font-bold mt-1">#{data.tracking.tracking_number}</p>
			</div>

			<div class="p-8">
				<div class="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
					<!-- Info -->
					<div class="space-y-6">
						<h2 class="text-xl font-black text-gray-900 border-b border-gray-100 pb-4">Tracking Information</h2>
						<div class="space-y-4">
							<div>
								<p class="text-xs text-gray-600 font-black uppercase tracking-widest">Tracking Number</p>
								<p class="text-lg font-mono font-bold text-gray-900">{data.tracking.tracking_number}</p>
							</div>
							<div>
								<p class="text-xs text-gray-600 font-black uppercase tracking-widest">Status</p>
								<span
									class="inline-block px-4 py-1.5 rounded-full font-black text-sm border mt-1 {getStatusClass(
										data.tracking.status
									)}"
								>
									{data.tracking.status.toUpperCase()}
								</span>
							</div>
							{#if data.tracking.carrier}
								<div>
									<p class="text-xs text-gray-600 font-black uppercase tracking-widest">Carrier</p>
									<p class="text-lg font-bold text-gray-900">{data.tracking.carrier}</p>
								</div>
							{/if}
							{#if data.tracking.estimated_delivery}
								<div>
									<p class="text-xs text-gray-600 font-black uppercase tracking-widest">Estimated Delivery</p>
									<p class="text-lg font-bold text-gray-900">
										{new Date(data.tracking.estimated_delivery).toLocaleDateString('id-ID', {
											day: 'numeric',
											month: 'long',
											year: 'numeric'
										})}
									</p>
								</div>
							{/if}
						</div>
					</div>

					<!-- Progress -->
					<div class="space-y-6">
						<h2 class="text-xl font-black text-gray-900 border-b border-gray-100 pb-4">Delivery Progress</h2>
						<div class="space-y-8 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
							{#each statuses as status, i}
								<div class="flex items-center gap-6 relative z-10">
									<div
										class="w-4 h-4 rounded-full border-2 {i <= currentIndex
											? 'bg-green-500 border-green-500 shadow-lg shadow-green-200'
											: 'bg-white border-gray-300'}"
									>
										{#if i <= currentIndex}
											<svg class="w-2.5 h-2.5 text-[#1b1b1b] mx-auto" fill="currentColor" viewBox="0 0 20 20">
												<path
													fill-rule="evenodd"
													d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
													clip-rule="evenodd"
												/>
											</svg>
										{/if}
									</div>
									<span class="font-black text-sm {i <= currentIndex ? 'text-gray-900' : 'text-gray-600'} uppercase tracking-widest">
										{status}
									</span>
								</div>
							{/each}
						</div>
					</div>
				</div>

				<!-- History -->
				{#if data.tracking.events && data.tracking.events.length > 0}
					<div class="bg-gray-50 rounded-3xl p-8 border border-gray-100">
						<h2 class="text-xl font-black text-gray-900 mb-8 flex items-center gap-3">
							<div class="w-1.5 h-6 bg-[#e11a21] rounded-full"></div>
							Tracking History
						</h2>
						<div class="space-y-8">
							{#each data.tracking.events as event}
								<div class="flex gap-6">
									<div class="flex-shrink-0 w-2 h-2 bg-[#e11a21] rounded-full mt-2 shadow-lg shadow-blue-200"></div>
									<div class="flex-1">
										<div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-2">
											<p class="font-black text-gray-900 uppercase tracking-widest text-sm">{event.status}</p>
											<p class="text-xs text-gray-600 font-bold">
												{new Date(event.date).toLocaleString('id-ID', {
													day: 'numeric',
													month: 'short',
													year: 'numeric',
													hour: '2-digit',
													minute: '2-digit'
												})}
											</p>
										</div>
										<p class="text-gray-600 text-sm font-medium leading-relaxed">{event.description}</p>
										{#if event.location}
											<p class="text-xs text-[#e11a21] font-black mt-2 uppercase tracking-tighter flex items-center gap-1">
												<svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
													<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
													<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
												</svg>
												{event.location}
											</p>
										{/if}
									</div>
								</div>
							{/each}
						</div>
					</div>
				{/if}

				<div class="mt-12 text-center">
					<a
						href="/store"
						class="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 text-[#1b1b1b] font-black rounded-2xl hover:bg-gray-800 transition-all shadow-xl"
					>
						<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
						</svg>
						Return to Store
					</a>
				</div>
			</div>
		</div>
	</div>
</div>
