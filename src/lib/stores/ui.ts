import { writable } from 'svelte/store';

// Light/Dark Theme Store
function createThemeStore() {
    // Check for initial value (SSR safe)
    const initial = typeof localStorage !== 'undefined' ? (localStorage.getItem('theme') || 'dark') : 'dark';
    const { subscribe, set, update } = writable(initial);

    return {
        subscribe,
        toggle: () => update(t => {
            const next = t === 'light' ? 'dark' : 'light';
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem('theme', next);
                if (next === 'dark') {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
            }
            return next;
        }),
        init: () => {
             if (typeof localStorage !== 'undefined') {
                const theme = localStorage.getItem('theme') || 'dark';
                set(theme);
                if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
             }
        }
    };
}

export const theme = createThemeStore();

// Language Store
function createLanguageStore() {
    const initial = typeof localStorage !== 'undefined' ? (localStorage.getItem('language') || 'id') : 'id';
    const { subscribe, set, update } = writable(initial);

    return {
        subscribe,
        toggle: () => update(l => {
            const next = l === 'id' ? 'en' : 'id';
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem('language', next);
            }
            return next;
        }),
        set: (val: 'id' | 'en') => {
            set(val);
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem('language', val);
            }
        }
    };
}

export const lang = createLanguageStore();
