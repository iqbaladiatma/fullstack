import { query } from '$lib/server/db';

export async function load() {
    const courses = await query(
        'SELECT * FROM courses WHERE is_active = 1 ORDER BY created_at DESC'
    ) as any[];

    const levels = [
        { value: 'beginner', label: 'Beginner' },
        { value: 'intermediate', label: 'Intermediate' },
        { value: 'advanced', label: 'Advanced' }
    ];

    return {
        courses,
        levels,
        hasFreeAccess: false // Mocked for now
    };
}
