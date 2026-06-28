<script lang="ts">
	import HeroSection from '$lib/components/portfolio/HeroSection.svelte';
	import AboutSection from '$lib/components/portfolio/AboutSection.svelte';
	import EducationSection from '$lib/components/portfolio/EducationSection.svelte';
	import AnnouncementsSection from '$lib/components/portfolio/AnnouncementsSection.svelte';
	import SkillsSection from '$lib/components/portfolio/SkillsSection.svelte';
	import ExperiencesSection from '$lib/components/portfolio/ExperiencesSection.svelte';
	import ActivitiesSection from '$lib/components/portfolio/ActivitiesSection.svelte';
	import ProjectsSection from '$lib/components/portfolio/ProjectsSection.svelte';
	import CertificatesSection from '$lib/components/portfolio/CertificatesSection.svelte';
	import ResumeSection from '$lib/components/portfolio/ResumeSection.svelte';
	import ContactSection from '$lib/components/portfolio/ContactSection.svelte';
	import Footer from '$lib/components/portfolio/Footer.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>{data.hero.name} | Portfolio - Full Stack Developer</title>
	
	<!-- Basic Meta Tags -->
	<meta name="description" content={data.hero.description} />
	<meta name="keywords" content="Full Stack Developer, Web3, Solidity, Laravel, Svelte, React" />
	<meta name="author" content={data.hero.name} />
	<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
	
	<!-- Canonical URL -->
	<link rel="canonical" href="https://iqbaladiatma.com/portfolio" />
	
	<!-- Open Graph / Facebook -->
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://iqbaladiatma.com/portfolio" />
	<meta property="og:title" content="{data.hero.name} | Portfolio" />
	<meta property="og:description" content={data.hero.description} />
	<meta property="og:image" content={data.hero.image || 'https://iqbaladiatma.com/assets/ppku.png'} />
	
	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:url" content="https://iqbaladiatma.com/portfolio" />
	<meta name="twitter:title" content="{data.hero.name} | Portfolio" />
	<meta name="twitter:description" content={data.hero.description} />
	<meta name="twitter:image" content={data.hero.image || 'https://iqbaladiatma.com/assets/ppku.png'} />

	<!-- Structured Data JSON-LD -->
	{@html `<script type="application/ld+json">
		{
			"@context": "https://schema.org",
			"@type": "Person",
			"name": "${data.hero.name}",
			"jobTitle": "Full Stack Web Developer",
			"url": "https://iqbaladiatma.com/",
			"image": "https://iqbaladiatma.com${data.hero.image || '/assets/ppku.png'}",
			"sameAs": [
				"https://linkedin.com/in/iqbaladiatma",
				"https://github.com/iqbaladiatma",
				"https://instagram.com/iq_html"
			],
			"knowsAbout": [
				"Laravel", "React.js", "Solidity", "Blockchain", "Svelte", "PHP", "Node.js"
			],
			"alumniOf": {
				"@type": "Organization",
				"name": "IDN Boarding School"
			}
		}
	</script>`}
</svelte:head>

<main class="min-h-screen bg-[#fbf8f0]">
	<HeroSection heroData={data.hero} />
	<AboutSection aboutData={data.about} />
	<EducationSection education={data.education} />
	<AnnouncementsSection />
	<SkillsSection
		technicalSkills={data.technical_skills}
		professionalSkills={data.professional_skills}
		tools={data.tools}
	/>
	<ExperiencesSection experiences={data.experiences} />
	<ActivitiesSection activities={data.activities} />
	<ProjectsSection
		featuredProjects={data.featuredProjects}
		allProjects={data.allProjects}
		availableTech={data.availableTech}
	/>
	<CertificatesSection certificates={data.certificates} />
	<ResumeSection name={data.hero.name} />
	<ContactSection contactData={data.contact} />
</main>

<Footer heroData={data.hero} />
