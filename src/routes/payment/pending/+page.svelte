<script lang="ts">
	import { page } from '$app/state';
	const orderId = $derived(page.url.searchParams.get('order_id'));
	const message = $derived(
		page.url.searchParams.get('message') || 'Pembayaran Anda sedang diproses. Mohon tunggu konfirmasi.'
	);
</script>

<svelte:head>
	<title>Pembayaran Pending - Store</title>
</svelte:head>

<div class="min-h-screen bg-gray-900 pt-28 pb-12 font-sans">
	<div class="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
		<div class="bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-10 text-center shadow-2xl">
			<div class="mb-8">
				<div class="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
					<svg class="w-10 h-10 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
						/>
					</svg>
				</div>
				<h1 class="text-3xl font-black text-[#1b1b1b] mb-3">Pembayaran Pending</h1>
				<p class="text-gray-600 font-bold">
					{message}
				</p>
			</div>

			{#if orderId}
				<p class="mb-8 text-sm text-gray-600 font-bold uppercase tracking-widest">
					Order ID: <span class="text-yellow-400 font-mono">{orderId}</span>
				</p>
			{/if}

			<div class="mb-8 bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-6 text-left">
				<div class="flex items-start gap-4">
					<svg class="w-6 h-6 text-yellow-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
						/>
					</svg>
					<div>
						<h4 class="font-black text-yellow-400 text-sm uppercase tracking-widest">Instruksi</h4>
						<p class="text-yellow-300 text-xs mt-1 font-bold leading-relaxed">
							Selesaikan pembayaran sesuai metode yang dipilih. Anda akan menerima konfirmasi setelah
							pembayaran diproses.
						</p>
					</div>
				</div>
			</div>

			<div class="space-y-4">
				<a
					href="/store/orders"
					class="block w-full bg-yellow-600 hover:bg-yellow-700 text-[#1b1b1b] py-4 px-6 rounded-2xl font-black transition-all shadow-lg shadow-yellow-900/20"
				>
					Cek Status Pesanan
				</a>
				<a
					href="/store"
					class="block w-full bg-gray-700 hover:bg-gray-600 text-[#1b1b1b] py-4 px-6 rounded-2xl font-black transition-all"
				>
					Lanjut Belanja
				</a>
				<a
					href="/store/dashboard"
					class="block w-full bg-[#e11a21] hover:bg-[#e11a21] text-[#1b1b1b] py-4 px-6 rounded-2xl font-black transition-all shadow-lg shadow-blue-900/20"
				>
					Dashboard Toko
				</a>
			</div>
		</div>
	</div>
</div>
