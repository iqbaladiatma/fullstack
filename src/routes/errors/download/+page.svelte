<script lang="ts">
    import { page } from '$app/state';

    let error = $derived(page.url.searchParams.get('error') || 'An unexpected error occurred.');
    let reason = $derived(page.url.searchParams.get('reason'));
</script>

<svelte:head>
    <title>Download Error - Iqbal World</title>
</svelte:head>

<div class="py-12">
    <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
        <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg">
            <div class="p-6 text-gray-900">
                <div class="max-w-2xl mx-auto text-center">
                    <div class="mb-8">
                        <svg class="w-16 h-16 text-red-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path>
                        </svg>
                        <h1 class="text-3xl font-bold text-gray-900 mb-2">Download Error</h1>
                        <p class="text-lg text-gray-600">{error}</p>
                    </div>
                    
                    {#if reason}
                        <div class="bg-gray-50 p-4 rounded-lg mb-6">
                            <p class="text-sm text-gray-700">
                                {#if reason === 'expired'}
                                    This download link has expired. Please contact support if you need access to this file.
                                {:else if reason === 'download_limit_reached'}
                                    You have reached the maximum number of downloads for this product. Please contact support if you need additional downloads.
                                {:else if reason === 'file_not_found'}
                                    The requested file could not be found on our servers. Please contact support for assistance.
                                {:else if reason === 'invalid_token'}
                                    The download link is invalid or has been tampered with. Please use the original link provided in your purchase confirmation.
                                {:else}
                                    An unexpected error occurred while processing your download request.
                                {/if}
                            </p>
                        </div>
                    {/if}
                    
                    <div class="space-y-4">
                        <a href="/store" 
                           class="inline-block bg-[#e11a21] hover:bg-[#e11a21] text-[#1b1b1b] font-bold py-2 px-4 rounded">
                            Return to Store
                        </a>
                        
                        <div>
                            <a href="/academy/my-dashboard" 
                               class="text-[#e11a21] hover:text-[#e11a21]lue-800 underline">
                                View My Purchases
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
