<script lang="ts">
    import { onMount } from 'svelte';
    import { fade, slide } from 'svelte/transition';

    let visible = $state(false);

    onMount(() => {
        const consent = localStorage.getItem('cookie-consent');
        if (!consent) {
            // Show with a slight delay
            setTimeout(() => {
                visible = true;
            }, 2000);
        }
    });

    function accept() {
        localStorage.setItem('cookie-consent', 'accepted');
        visible = false;
    }

    function decline() {
        localStorage.setItem('cookie-consent', 'declined');
        visible = false;
    }
</script>

{#if visible}
    <div 
        class="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:w-[400px] z-[2000]"
        transition:slide={{ axis: 'y' }}
    >
        <div class="bg-white/95 backdrop-blur-xl border border-gray-200 shadow-2xl rounded-2xl p-6 md:p-8 flex flex-col gap-5">
            <!-- Icon & Glow -->
            <div class="flex items-center gap-4">
                <div class="relative">
                    <div class="absolute inset-0 bg-[#e11a21] rounded-xl blur-lg opacity-20 animate-pulse"></div>
                    <div class="relative w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-[#e11a21]">
                        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M21.598 11.064a1 1 0 0 0-1.054-.112A9.204 9.204 0 0 1 12 12.5a9.204 9.204 0 0 1-8.544-1.548 1 1 0 0 0-1.054.112c-.328.243-.448.666-.3 1.033A9.998 9.998 0 0 0 12 21.998a9.998 9.998 0 0 0 9.898-9.899c.148-.367.028-.79-.3-1.033zM12 19.998a8.001 8.001 0 0 1-7.893-7.894 11.196 11.196 0 0 0 7.893 1.396 11.196 11.196 0 0 0 7.893-1.396A8.001 8.001 0 0 1 12 19.998z"></path></svg>
                    </div>
                </div>
                <h3 class="font-bold text-gray-900 text-lg">Cookie Notice</h3>
            </div>

            <p class="text-sm text-gray-600 leading-relaxed">
                We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.
                <a href="/privacy-policy" class="text-[#e11a21] hover:underline font-medium ml-1">Read Policy</a>
            </p>

            <div class="flex items-center gap-3">
                <button 
                    onclick={accept}
                    class="flex-1 py-3 px-4 bg-gray-900 hover:bg-gray-800 text-[#1b1b1b] font-bold rounded-xl transition-all duration-300 shadow-lg shadow-gray-200 active:scale-95"
                >
                    Accept All
                </button>
                <button 
                    onclick={decline}
                    class="py-3 px-6 bg-gray-50 hover:bg-gray-100 text-gray-600 font-medium rounded-xl border border-gray-200 transition-all active:scale-95"
                >
                    No
                </button>
            </div>
        </div>
    </div>
{/if}

<style>
    /* Premium touch for the text */
    h3 {
        letter-spacing: -0.01em;
    }
</style>
