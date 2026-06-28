import { query } from '$lib/server/db';

export async function load() {
    const featuredServices = await query(
        'SELECT * FROM services WHERE is_active = 1 AND is_featured = 1 ORDER BY sort_order'
    ) as any[];

    const services = await query(
        'SELECT * FROM services WHERE is_active = 1 ORDER BY sort_order'
    ) as any[];

    return {
        featuredServices,
        services
    };
}
