import { query } from '$lib/server/db';

export async function load() {
    const services = await query(
        'SELECT * FROM services WHERE is_active = 1 ORDER BY category, sort_order'
    ) as any[];

    // Group services by category
    const groupedServices = services.reduce((acc, service) => {
        if (!acc[service.category]) {
            acc[service.category] = [];
        }
        acc[service.category].push({
            ...service,
            features: typeof service.features === 'string' ? JSON.parse(service.features) : (service.features || [])
        });
        return acc;
    }, {} as Record<string, any[]>);

    const categories = {
        all: 'Semua Layanan',
        website: 'Website Development',
        'pc-service': 'PC Service & Assembly',
        bot: 'Bot Development',
        server: 'Server Maintenance',
        project: 'Project Management'
    };

    return {
        groupedServices,
        categories
    };
}
