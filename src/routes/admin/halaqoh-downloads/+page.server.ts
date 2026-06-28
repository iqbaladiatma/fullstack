import { query } from '$lib/server/db';

export async function load() {
    const downloads = await query('SELECT * FROM halaqoh_downloads ORDER BY created_at DESC') as any[];

    return {
        downloads
    };
}
