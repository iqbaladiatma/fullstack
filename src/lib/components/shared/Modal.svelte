<script lang="ts">
    import { createEventDispatcher } from 'svelte';
    import { fade, scale } from 'svelte/transition';

    let { show, title, children } = $props();
    const dispatch = createEventDispatcher();

    $effect(() => {
        if (show) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    function handleKeydown(e: KeyboardEvent) {
        if (e.key === 'Escape' && show) {
            dispatch('requestClose');
        }
    }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if show}
<div 
    class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
    role="dialog"
    aria-modal="true"
>
    <!-- Background backdrop -->
    <button 
        transition:fade={{ duration: 300 }}
        onclick={() => dispatch('requestClose')}
        onkeydown={(e) => e.key === 'Enter' && dispatch('requestClose')}
        class="absolute inset-0 bg-black/80 backdrop-blur-md border-none w-full h-full cursor-default"
        aria-label="Close modal"
    ></button>

    <!-- Modal Content -->
    <div 
        transition:scale={{ start: 0.9, duration: 400, opacity: 0 }}
        class="relative w-full max-w-2xl bg-white/90 border border-black/5 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl"
        style="perspective: 1000px;"
    >
        <!-- Header -->
        <div class="flex items-center justify-between p-6 border-b border-gray-200">
            <h3 class="text-xl font-bold text-[#1b1b1b]">
                {title}
            </h3>
            <button 
                onclick={() => dispatch('requestClose')}
                class="p-2 rounded-full bg-gray-100 text-gray-600 hover:text-[#1b1b1b] hover:bg-[#fecf3a]/10 transition-all"
                aria-label="Close"
            >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        </div>

        <!-- Body -->
        <div class="p-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
            {@render children()}
        </div>

        <!-- Decorative elements -->
        <div class="absolute top-0 right-0 w-32 h-32 bg-[#e11a21]/10 blur-[60px] -z-10 rounded-full"></div>
        <div class="absolute bottom-0 left-0 w-32 h-32 bg-[#e11a21]/10 blur-[60px] -z-10 rounded-full"></div>
    </div>
</div>
{/if}

<style>
    .custom-scrollbar::-webkit-scrollbar {
        width: 6px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
        background: rgba(255, 255, 255, 0.02);
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.1);
        border-radius: 10px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
        background: rgba(34, 211, 238, 0.3);
    }
</style>
