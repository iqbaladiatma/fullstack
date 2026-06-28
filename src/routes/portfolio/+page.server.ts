

export const prerender = true;

export async function load() {
    const hero = {
        name: 'Iqbal Muhammad Adiatma',
        title: 'Full Stack Web Developer & AI Enthusiast',
        description: 'An 11th-grade Software Engineering student at IDN Boarding School with professional experience as a Full Stack Web Developer in the FinTech and Web3 sectors.',
        image: '/assets/ppku.png',
        typing_texts: ['Full Stack Developer', 'AI Enthusiast', 'Web3 & Solidity', 'Technical Instructor', 'Public Speaker'],
        socialLinks: [
            { url: 'https://github.com/iqbaladiatma', svg: '<i class="fab fa-github text-2xl"></i>' },
            { url: 'https://linkedin.com/in/iqbaladiatma', svg: '<i class="fab fa-linkedin-in text-2xl"></i>' },
            { url: 'https://instagram.com/iq_html', svg: '<i class="fab fa-instagram text-2xl"></i>' }
        ]
    };

    const about = {
        title: 'Professional Summary',
        subtitle: 'Engineering scalable software solutions that drive real-world social and institutional impact.',
        description: 'An 11th-grade Software Engineering student at IDN Boarding School with professional experience as a Full Stack Web Developer in the FinTech and Web3 sectors. Proficient in managing the Laravel 12 ecosystem, React.js, and developing Smart Contracts using Solidity. Proven track record as a technical instructor and guest lecturer at both university and secondary school levels, focusing on democratizing AI technology for business and education.'
    };

    const contact = {
        email: 'iqbalmuhammadadiatma@gmail.com',
        phone: '+62 895403003558',
        address: 'Central Java, Indonesia • Blora, 58219'
    };

    // Skills & Interests
    const technical_skills = [
        { name: 'Laravel 12', percentage: 95, color: '#FF2D20', icon: 'fab fa-laravel' },
        { name: 'React.js', percentage: 90, color: '#61DAFB', icon: 'fab fa-react' },
        { name: 'Solidity', percentage: 85, color: '#363636', icon: 'fab fa-ethereum' },
        { name: 'Svelte', percentage: 85, color: '#FF3E00', icon: 'fas fa-cube' },
        { name: 'Node.js', percentage: 85, color: '#339933', icon: 'fab fa-node' },
        { name: 'Tailwind CSS', percentage: 95, color: '#3178C6', icon: 'fas fa-wind' },
        { name: 'PHP', percentage: 95, color: '#777BB4', icon: 'fab fa-php' },
        { name: 'Python', percentage: 80, color: '#3776AB', icon: 'fab fa-python' }
    ];

    const professional_skills = [
        { name: 'Public Speaking', percentage: 95, color: '#F59E0B', icon: 'fas fa-microphone' },
        { name: 'Tech Education', percentage: 95, color: '#10B981', icon: 'fas fa-chalkboard-teacher' },
        { name: 'Policy Analysis', percentage: 85, color: '#3B82F6', icon: 'fas fa-file-contract' },
        { name: 'Agile Methodology', percentage: 90, color: '#8B5CF6', icon: 'fas fa-sync' }
    ];

    const tools = [
        { name: 'VS Code', icon: 'fas fa-code', color: '#007acc' },
        { name: 'Git', icon: 'fab fa-git-alt', color: '#f14e32' },
        { name: 'Figma', icon: 'fab fa-figma', color: '#F24E1E' },
        { name: 'Hardhat', icon: 'fas fa-hammer', color: '#FFF100' },
        { name: 'cPanel', icon: 'fas fa-server', color: '#FF6C2C' },
        { name: 'Google Gemini', icon: 'fas fa-brain', color: '#4285F4' }
    ];

    // Experiences (Professional)
    const experiences = [
        {
            company: 'Abu Hurairah Islamic Boarding School Mataram',
            title: 'Full Stack Developer',
            period: 'Feb 2026',
            location: 'Mataram',
            start_date: '2026-02-01',
            end_date: null,
            description: 'Engineered and deployed a comprehensive Quality Management System (QMS) digitized specifically for ISO 9001:2015 compliance. Architected and automated 15 core ISO standard procedures into a unified, modular platform as a PWA.',
            technologies: ['Laravel 12', 'PWA', 'ISO 9001:2015', 'System Automation'],
            company_logo: null
        },
        {
            company: 'Meetsin.id',
            title: 'Full Stack Web Developer',
            period: 'Nov 2025 - Present',
            location: 'Remote',
            start_date: '2025-11-01',
            end_date: null,
            description: 'Full-cycle development utilizing Laravel 12, Livewire, and Alpine.js. Integrated PWA technology and managed complex Eloquent relationships and system security audits.',
            technologies: ['Laravel 12', 'Livewire', 'Alpine.js', 'Tailwind CSS'],
            company_logo: null
        },
        {
            company: 'CryptoSharia Indonesia',
            title: 'Software Developer',
            period: 'Nov 2025 - Present',
            location: 'Remote',
            start_date: '2025-11-01',
            end_date: null,
            description: 'Contribute to the full SDLC for a modern Web3 platform. Develop and debug Smart Contracts using Solidity, Hardhat, and integrate with React JS frontend.',
            technologies: ['Web3', 'Solidity', 'Hardhat', 'React JS', 'Laravel 12'],
            company_logo: null
        },
        {
            company: 'PT Syariah Saham Indonesia',
            title: 'Full Stack Web Developer',
            period: 'Oct 2025 - Present',
            location: 'Remote',
            start_date: '2025-10-01',
            end_date: null,
            description: 'Develop and optimize core FinTech platform features using Laravel 12 and Filament. Translate UI/UX wireframes into high-performance web applications.',
            technologies: ['Laravel 12', 'Filament', 'cPanel', 'FinTech'],
            company_logo: null
        }
    ];

    // Leadership & Activities
    const activities = [
        {
            organization: 'Universitas AMIKOM Yogyakarta',
            role: 'Guest Lecturer (Artificial Intelligence)',
            period: 'Nov 2025',
            location: 'Yogyakarta',
            description: 'Delivered "Beyond the Canvas: Understanding AI at Work" lecture. Led hands-on workshops using Google Colab, Teachable Machine, and Gemini API.',
            impact: 'Educated university students on core AI/ML principles and industry applications.'
        },
        {
            organization: 'Himpunan Mahasiswa Administrasi Bisnis UNDIP',
            role: 'Workshop Facilitator (Artificial Intelligence)',
            period: 'Nov 2025',
            location: 'Semarang',
            description: 'Sole speaker for "Workshop Artificial Intelligent for Adbisian", connecting complex AI concepts to practical business administration applications.',
            impact: 'Enabled business students to leverage AI for practical administration tasks.'
        },
        {
            organization: 'IDN Mengajar',
            role: 'Technical Instructor & Community Educator',
            period: 'Sept 2025',
            location: 'Multi-City (Purwokerto, Kediri, Ungaran)',
            description: 'Delivered technology workshops to 200+ students. Covered AI for Founders, Front-End Web Dev, UI/UX Design (Figma), and Cyber Security.',
            details: [
                'SMK Muhammadiyyah Bobotsari: AI for Founders & MSME automation.',
                'MSW Sabilil Mukminin: Digitized records with Excel & AI curriculum.',
                'SMP Pawyatan Daha 2: Front-End Web Development basics.',
                'SMP Al-Ihsan Ungaran: Cyber Security & Computational Thinking.'
            ]
        },
        {
            organization: 'Asia World Model United Nations (AYIMUN)',
            role: 'Delegate of ECOSOC (Germany)',
            period: 'Oct 2025',
            location: 'Online',
            description: 'Engaged in high-level debates on global socio-economic issues. Conducted research on international policies and drafted comprehensive resolutions.',
            impact: 'Advocated for strategic solutions in a multicultural environment.'
        }
    ];

    const education = [
        {
            school: 'SMK IDN Boarding School Karanganyar',
            degree: 'Software Developer / RPL',
            period: '2024 - 2027',
            gpa: '5.0 / 5.0',
            location: 'Karanganyar, IDN'
        }
    ];

    // Projects
    const featuredProjects = [
        {
            title: 'ISO 9001:2015 QMS',
            slug: 'qms-iso-9001',
            description: 'Quality Management System for Abu Hurairah Islamic Boarding School, automating 15 core ISO procedures.',
            thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
            tech_stack: ['Laravel 12', 'PWA', 'MySQL'],
            is_featured: 1,
            demo_url: '#',
            repo_url: '#'
        },
        {
            title: 'FinTech Platform Core',
            slug: 'fintech-core',
            description: 'Feature optimization and maintenance for PT Syariah Saham Indonesia platform.',
            thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
            tech_stack: ['Laravel 12', 'Filament', 'FinTech'],
            is_featured: 1,
            demo_url: '#',
            repo_url: '#'
        },
        {
            title: 'Web3 Crypto Platform',
            slug: 'web3-crypto',
            description: 'Decentralized platform development using Smart Contracts and React.',
            thumbnail: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&q=80',
            tech_stack: ['Solidity', 'Hardhat', 'React JS'],
            is_featured: 1,
            demo_url: '#',
            repo_url: '#'
        }
    ];

    const allProjects = featuredProjects;

    // RESTORE Certificates / Awards
    const certificates = [
        {
            title: 'Delegate of The Economic Social Council',
            issuer: 'Asia World Model United Nations (AYIMUN)',
            issued_date: '2025-10-01',
            credential_url: '#',
            image_url: null,
            description: 'Acted as the official delegate for Germany, engaging in high-level debates regarding global socio-economic issues.',
            status: 'active'
        },
        {
            title: 'Workshop Facilitator (AI)',
            issuer: 'Himpunan Mahasiswa Administrasi Bisnis UNDIP',
            issued_date: '2025-11-01',
            credential_url: '#',
            image_url: null,
            description: 'Sole speaker for "Workshop Artificial Intelligent for Adbisian".',
            status: 'active'
        }
    ];

    const availableTech = [...new Set(allProjects.flatMap(p => p.tech_stack || []))];

    return {
        hero,
        about,
        technical_skills,
        professional_skills,
        tools,
        experiences,
        activities,
        education,
        featuredProjects,
        allProjects,
        certificates,
        contact,
        availableTech
    };
}
