<script lang="ts">
	import { page } from '$app/state';
	const orderId = $derived(page.url.searchParams.get('order_id'));
	const message = $derived(page.url.searchParams.get('message') || 'Maaf, pembayaran tidak dapat diproses. Silakan coba lagi.');
</script>

<svelte:head>
	<title>Pembayaran Gagal - Store</title>
</svelte:head>

<div class="min-h-screen bg-gray-900 pt-28 pb-12 font-sans">
	<div class="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
		<div class="bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-10 text-center shadow-2xl">
			<div class="mb-8">
				<div class="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
					<svg class="w-10 h-10 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M6 18L18 6M6 6l12 12"
						/>
					</svg>
				</div>
				<h1 class="text-3xl font-black text-[#1b1b1b] mb-3">Pembayaran Gagal</h1>
				<p class="text-gray-600 font-bold">
					{message}
				</p>
			</div>

			{#if orderId}
				<p class="mb-8 text-sm text-gray-600 font-bold uppercase tracking-widest">
					Order ID: <span class="text-red-400 font-mono">{orderId}</span>
				</p>
			{/if}

			<div class="space-y-4">
				<a
					href="/store/orders"
					class="block w-full bg-red-600 hover:bg-red-700 text-[#1b1b1b] py-4 px-6 rounded-2xl font-black transition-all shadow-lg shadow-red-900/20"
				>
					Coba Lagi
				</a>
				<a
					href="/store"
					class="block w-full bg-gray-700 hover:bg-gray-600 text-[#1b1b1b] py-4 px-6 rounded-2xl font-black transition-all"
				>
					Kembali ke Toko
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
