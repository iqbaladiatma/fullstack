import { query } from '$lib/server/db';

export async function load() {
    const featuredProjects = await query(
        'SELECT * FROM projects WHERE is_featured = 1 AND is_active = 1 LIMIT 3'
    ) as any[];

    const allProjects = await query(
        'SELECT * FROM projects WHERE is_active = 1 ORDER BY created_at DESC LIMIT 8'
    ) as any[];

    // Process tech stack
    const processProject = (p: any) => ({
        ...p,
        tech_stack: typeof p.tech_stack === 'string' ? JSON.parse(p.tech_stack) : (p.tech_stack || [])
    });

    return {
        featuredProjects: featuredProjects.map(processProject),
        allProjects: allProjects.map(processProject),
        settings: {
            company_name: 'DevServices',
            company_description: 'Solusi teknologi terpercaya untuk kebutuhan bisnis Anda. Kami menciptakan solusi teknologi yang mengubah ide menjadi kenyataan.',
            total_projects: 50,
            total_clients: 30,
            featured_enabled: true,
            featured_title: 'Project',
            featured_subtitle: 'Beberapa karya terbaik yang telah kami selesaikan dengan standar kualitas tinggi.',
            all_enabled: true,
            all_title: 'Semua',
            all_subtitle: 'Kumpulan project yang telah kami kerjakan menggunakan berbagai teknologi modern.',
            show_filter: true
        }
    };
}
