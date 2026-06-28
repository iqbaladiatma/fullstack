<script lang="ts">
    import { onMount } from 'svelte';


    let visible = $state(false);

    function handleScroll() {
        visible = window.scrollY > 500;
    }

    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    onMount(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    });
</script>

{#if visible}
    <button
        onclick={scrollToTop}
        class="fixed bottom-8 right-8 z-[1001] w-14 h-14 bg-gradient-to-br from-[#e11a21] to-[#e11a21] text-[#1b1b1b] rounded-2xl shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-90 group border border-black/5 btn-magnetic"
        aria-label="Scroll to top"
    >
        <svg 
            class="w-6 h-6 transition-transform duration-300 group-hover:-translate-y-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            stroke-width="2.5"
        >
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
        
        <!-- Glow Effect -->
        <div class="absolute inset-0 bg-[#e11a21] opacity-0 group-hover:opacity-20 blur-xl transition-opacity rounded-2xl"></div>
    </button>
{/if}
