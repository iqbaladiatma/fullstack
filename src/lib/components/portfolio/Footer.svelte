<script lang="ts">
	import { t } from '$lib/i18n';
	let { heroData } = $props();
    const currentYear = new Date().getFullYear();
</script>

<footer class="relative bg-[var(--bg-main)] text-[var(--text-main)] overflow-hidden border-t border-[var(--border-main)] font-outfit transition-colors duration-300">
    <!-- Background Elements -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] opacity-[0.05] bg-center"></div>
        <div class="absolute -top-40 -left-40 w-96 h-96 bg-[#e11a21]/5 rounded-full blur-[100px]"></div>
        <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-[#e11a21]/5 rounded-full blur-[100px]"></div>
    </div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="grid lg:grid-cols-4 md:grid-cols-2 gap-12 mb-16">
            <!-- Brand Section -->
            <div class="lg:col-span-1">
                <div class="flex items-center gap-3 mb-8 group">
                    <div class="w-12 h-12 bg-gradient-to-br from-[#e11a21] to-[#e11a21] rounded-2xl flex items-center justify-center shadow-xl shadow-[#e11a21]/10 group-hover:rotate-6 transition-transform duration-500">
                        <span class="text-[#1b1b1b] font-black text-xl">IW</span>
                    </div>
                    <span class="text-2xl font-bold text-[var(--text-main)] tracking-tight">
                        Iqbal World
                    </span>
                </div>
                <p class="text-[var(--text-muted)] leading-relaxed mb-6 text-sm">
                    Crafting digital experiences with passion and precision. Building the future one line of code at a time.
                </p>
                <div class="flex gap-4">
                    <a href="https://github.com/iqbaladiatma" target="_blank" class="w-12 h-12 bg-[var(--bg-card)] rounded-xl flex items-center justify-center text-[var(--text-muted)] hover:bg-[#fecf3a]/10 hover:text-[var(--text-main)] transition-all hover:-translate-y-1 border border-[var(--border-main)] group" aria-label="GitHub">
                        <i class="fab fa-github text-xl"></i>
                    </a>
                    <a href="https://linkedin.com/in/iqbaladiatma" target="_blank" class="w-12 h-12 bg-[var(--bg-card)] rounded-xl flex items-center justify-center text-[var(--text-muted)] hover:bg-[#fecf3a]/10 hover:text-[var(--text-main)] transition-all hover:-translate-y-1 border border-[var(--border-main)] group" aria-label="LinkedIn">
                        <i class="fab fa-linkedin-in text-xl"></i>
                    </a>
                    <a href="https://instagram.com/iq_html" target="_blank" class="w-12 h-12 bg-[var(--bg-card)] rounded-xl flex items-center justify-center text-[var(--text-muted)] hover:bg-[#fecf3a]/10 hover:text-[var(--text-main)] transition-all hover:-translate-y-1 border border-[var(--border-main)] group" aria-label="Instagram">
                        <i class="fab fa-instagram text-xl"></i>
                    </a>
                </div>
            </div>

            <!-- Quick Links -->
            <div>
                <h4 class="text-[var(--text-main)] font-bold mb-8 uppercase tracking-widest text-xs opacity-50">Sitemap</h4>
                <ul class="space-y-4 text-sm text-[var(--text-muted)]">
                    <li><a href="#home" class="hover:text-[#e11a21] transition-colors flex items-center gap-3 group">
                        <span class="w-1 h-1 bg-gray-700 rounded-full group-hover:bg-[#e11a21] transition-all group-hover:scale-150"></span> {$t('nav.home')}
                    </a></li>
                    <li><a href="#about" class="hover:text-[#e11a21] transition-colors flex items-center gap-3 group">
                        <span class="w-1 h-1 bg-gray-700 rounded-full group-hover:bg-[#e11a21] transition-all group-hover:scale-150"></span> {$t('nav.about')}
                    </a></li>
                    <li><a href="#skills" class="hover:text-[#e11a21] transition-colors flex items-center gap-3 group">
                        <span class="w-1 h-1 bg-gray-700 rounded-full group-hover:bg-[#e11a21] transition-all group-hover:scale-150"></span> {$t('nav.skills')}
                    </a></li>
                    <li><a href="#portfolio" class="hover:text-[#e11a21] transition-colors flex items-center gap-3 group">
                        <span class="w-1 h-1 bg-gray-700 rounded-full group-hover:bg-[#e11a21] transition-all group-hover:scale-150"></span> {$t('nav.projects')}
                    </a></li>
                </ul>
            </div>

            <!-- Quick Connect -->
            <div>
                <h4 class="text-[var(--text-main)] font-bold mb-8 uppercase tracking-widest text-xs opacity-50">{$t('footer.connect')}</h4>
                <div class="space-y-6">
                    <div class="p-6 bg-[var(--bg-card)] rounded-2xl border border-[var(--border-main)] inline-block group hover:bg-[#fecf3a]/10 transition-colors duration-500">
                        <i class="fas fa-qrcode text-5xl text-[var(--text-main)] opacity-20 group-hover:opacity-100 transition-opacity"></i>
                    </div>
                    <p class="text-xs text-[var(--text-muted)] leading-relaxed uppercase tracking-widest font-bold">
                        Systems v2.0 // Active
                    </p>
                </div>
            </div>
        </div>

        <div class="border-t border-[var(--border-main)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p class="text-[var(--text-muted)] text-sm">
                &copy; {currentYear} {heroData?.name || 'Iqbal M. Adiatma'}. All rights reserved.
            </p>
            <div class="flex items-center gap-6 text-sm text-[var(--text-muted)]">
                <span class="flex items-center gap-2">
                    <span class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    System Online
                </span>
                <span>v2.0.0</span>
            </div>
        </div>
    </div>
</footer>
