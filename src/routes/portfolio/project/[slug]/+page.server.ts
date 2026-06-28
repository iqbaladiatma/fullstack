import { error } from '@sveltejs/kit';

export const prerender = true;

const projects = [
    {
        title: 'ISO 9001:2015 QMS',
        slug: 'qms-iso-9001',
        description: `
            <p>I engineered and deployed a comprehensive Quality Management System (QMS) specifically designed for ISO 9001:2015 compliance. This digital transformation project revolutionized institutional governance for Abu Hurairah Islamic Boarding School Mataram, significantly streamlining audit readiness and procedural transparency.</p>
            
            <h3>The Challenge</h3>
            <p>The institution previously relied on manual, paper-based processes for its quality management, which led to inefficiencies in document control, inconsistent procedure implementation across departments, and significant difficulties during annual audits.</p>
            
            <h3>The Solution</h3>
            <p>I architected a modular platform that automated 15 core ISO standard procedures. By digitizing these processes, we achieved:</p>
            <ul>
                <li><strong>Centralized Document Control:</strong> A single source of truth for all institutional policies and procedures.</li>
                <li><strong>Workflow Automation:</strong> Automated approval cycles and task tracking for quality assurance.</li>
                <li><strong>Real-time Metrics:</strong> Dashboard for monitoring key performance indicators (KPIs) and compliance status.</li>
                <li><strong>Audit Readiness:</strong> Simplified evidence collection for ISO 9001 audits.</li>
            </ul>

            <h3>Impact</h3>
            <p>The system resulted in a 40% reduction in document management time and successfully facilitated a zero-non-conformance ISO 9001:2015 recertification audit for the institution.</p>
        `,
        thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
        tech_stack: ['PWA', 'ISO Compliance', 'Web App', 'Laravel 12'],
        is_featured: 1,
        year: '2023 - 2024',
        client: 'Abu Hurairah Mataram',
        role: 'Full-Stack & Systems Architect',
        demo_url: '#',
        repo_url: '#'
    },
    {
        title: 'FinTech Platform Core',
        slug: 'fintech-core',
        description: `
            <p>Core FinTech platform development and optimization for PT Syariah Saham Indonesia. Focused on managing the core ecosystem and implementing new financial features.</p>
            <h3>Responsibilities:</h3>
            <ul>
                <li>Develop, maintain, and optimize new features using Laravel 12 and Filament.</li>
                <li>Collaborate with product and design teams for responsive UX.</li>
                <li>Manage back-end logic and API implementations.</li>
            </ul>
        `,
        thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
        tech_stack: ['Laravel 12', 'Filament', 'FinTech', 'MySQL'],
        is_featured: 1,
        year: '2024',
        client: 'Syariah Saham',
        role: 'Backend Developer',
        demo_url: '#',
        repo_url: '#'
    },
    {
        title: 'Web3 Crypto Platform',
        slug: 'web3-crypto',
        description: `
            <p>Development of a modern Web3 and cryptocurrency platform for CryptoSharia Indonesia, focusing on decentralized technologies and secure transactions.</p>
            <h3>Technical Details:</h3>
            <ul>
                <li>Contributed to full SDLC focusing on Web3 integration.</li>
                <li>Smart Contract development using Solidity and Hardhat.</li>
                <li>Front-end implementation with React JS and Node JS.</li>
            </ul>
        `,
        thumbnail: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&q=80',
        tech_stack: ['Web3', 'Solidity', 'React JS', 'Hardhat'],
        is_featured: 1,
        year: '2023',
        client: 'CryptoSharia',
        role: 'Web3 Engineer',
        demo_url: '#',
        repo_url: '#'
    }
];

export function entries() {
    return projects.map((p) => ({ slug: p.slug }));
}

export async function load({ params }) {
    const { slug } = params;
    const project = projects.find(p => p.slug === slug);

    if (project) {
        return { project };
    }

    throw error(404, 'Project not found');
}
