<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>Admin - Halaqoh Downloads</title>
</svelte:head>

<div class="min-h-screen bg-gray-50 pt-28 pb-12 font-sans">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
			<div class="p-8 border-b border-gray-50 bg-gray-50/50">
				<h1 class="text-2xl font-black text-gray-900">Data Download Sample Aplikasi Halaqoh</h1>
			</div>

			<div class="p-8">
				<div class="overflow-x-auto">
					<table class="w-full text-left border-collapse">
						<thead>
							<tr class="border-b-2 border-gray-900">
								<th class="py-4 px-4 text-sm font-black text-gray-900 uppercase tracking-wider">Tanggal</th>
								<th class="py-4 px-4 text-sm font-black text-gray-900 uppercase tracking-wider"
									>Nama Lengkap</th
								>
								<th class="py-4 px-4 text-sm font-black text-gray-900 uppercase tracking-wider"
									>Sekolah / Pesantren</th
								>
								<th class="py-4 px-4 text-sm font-black text-gray-900 uppercase tracking-wider"
									>Jumlah Santri</th
								>
							</tr>
						</thead>
						<tbody class="divide-y divide-gray-100">
							{#each data.downloads as download}
								<tr class="hover:bg-gray-50 transition-colors">
									<td class="py-4 px-4 text-sm text-gray-600 font-bold">
										{new Date(download.created_at).toLocaleString('id-ID')}
									</td>
									<td class="py-4 px-4 text-sm text-gray-900 font-black">{download.name}</td>
									<td class="py-4 px-4 text-sm text-gray-600 font-bold">{download.school}</td>
									<td class="py-4 px-4 text-sm text-gray-600 font-bold">{download.students_count}</td>
								</tr>
							{/each}
							{#if data.downloads.length === 0}
								<tr>
									<td colspan="4" class="py-12 text-center text-gray-600 font-bold"
										>Belum ada data download.</td
									>
								</tr>
							{/if}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	</div>
</div>
