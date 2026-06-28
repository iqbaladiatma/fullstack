<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import '$lib/app.css';
	import Sidebar from '$lib/components/shared/Sidebar.svelte';
	import CookieConsent from '$lib/components/shared/CookieConsent.svelte';
	import ScrollToTop from '$lib/components/shared/ScrollToTop.svelte';
	import { theme, lang } from '$lib/stores/ui';
    import { afterNavigate } from '$app/navigation';
	let { children, data } = $props();

	const hideNavbarPaths = ['/academy', '/dev', '/halaqoh-app'];
	let showNavbar = $derived(!hideNavbarPaths.some(path => page.url.pathname.startsWith(path)));

    function initLightweightReveal() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // For skill bars, we set the width to target width
                    if (entry.target.classList.contains('skill-bar')) {
                        const targetWidth = entry.target.getAttribute('style')?.match(/--target-width:\s*([\d.]+)%/)?.[1];
                        if (targetWidth) {
                            (entry.target as HTMLElement).style.width = `${targetWidth}%`;
                        }
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .scroll-3d, .scroll-scale, .skill-bar');
        revealElements.forEach(el => observer.observe(el));
    }

    onMount(() => {
        theme.init();

        // Native scroll progress bar
        const updateProgress = () => {
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (scrollHeight > 0) {
                const progress = window.scrollY / scrollHeight;
                const progressBar = document.querySelector('.scroll-progress-bar') as HTMLElement;
                if(progressBar) {
                    progressBar.style.transform = `scaleX(${progress})`;
                }
            }
        };
        
        window.addEventListener('scroll', updateProgress, { passive: true });
        
        // Add a slight delay to ensure DOM is ready
        setTimeout(initLightweightReveal, 100);

        return () => {
            window.removeEventListener('scroll', updateProgress);
        };
    });

    afterNavigate(() => {
        setTimeout(initLightweightReveal, 100);
    });
</script>

<div class="fixed top-0 left-0 w-full h-1 z-[10000] origin-left">
    <div class="scroll-progress-bar w-full h-full bg-gradient-to-r from-[#e11a21] via-[#e11a21] to-[#fecf3a] scale-x-0"></div>
</div>

{#if showNavbar}
	<Sidebar user={data.user} />
{/if}

<div class={showNavbar ? "lg:pl-[280px] pt-[72px] lg:pt-0 transition-all duration-300 min-h-screen" : "min-h-screen"}>
	{@render children()}
</div>

<ScrollToTop />
<CookieConsent />

<style>
	/* Background fix for scrolling */
	:global(html) {
		background-color: var(--bg-main);
	}

	/* Lightweight Scroll Reveal Defaults */
	:global(.reveal), :global(.reveal-left), :global(.reveal-right), :global(.scroll-3d), :global(.scroll-scale) { 
		opacity: 0;
		transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1);
		will-change: transform, opacity;
	}

	:global(.reveal) { transform: translateY(30px); }
	:global(.reveal-left) { transform: translateX(-30px); }
	:global(.reveal-right) { transform: translateX(30px); }
    :global(.scroll-3d) { transform: perspective(1000px) rotateX(10deg) translateY(20px); }
    :global(.scroll-scale) { transform: scale(0.95); }

    /* The visible class attached by IntersectionObserver */
	:global(.is-visible) {
		opacity: 1 !important;
		transform: translate(0, 0) scale(1) rotateX(0deg) !important;
	}

    /* Native transition for skill bars */
    :global(.skill-bar) {
        width: 0;
        transition: width 1s cubic-bezier(0.16, 1, 0.3, 1);
    }
</style>
