import { query } from '$lib/server/db';
import { error } from '@sveltejs/kit';

export async function load({ params }) {
    const { slug } = params;

    const services = await query(
        'SELECT * FROM services WHERE slug = ? AND is_active = 1',
        [slug]
    ) as any[];

    if (services.length === 0) {
        throw error(404, 'Layanan tidak ditemukan');
    }

    const service = {
        ...services[0],
        features: typeof services[0].features === 'string' ? JSON.parse(services[0].features) : (services[0].features || [])
    };

    const relatedServices = await query(
        'SELECT * FROM services WHERE category = ? AND slug != ? AND is_active = 1 LIMIT 3',
        [service.category, slug]
    ) as any[];

    const categoryLabels: Record<string, string> = {
        website: 'Website Development',
        'pc-service': 'PC Service & Assembly',
        bot: 'Bot Development',
        server: 'Server Maintenance',
        project: 'Project Management'
    };

    return {
        service,
        relatedServices,
        categoryLabel: categoryLabels[service.category] || service.category
    };
}
