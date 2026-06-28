import { query } from '$lib/server/db';

export async function load() {
    // Fetch stats
    const usersCount = await query('SELECT COUNT(*) as count FROM users') as any[];
    const coursesCount = await query('SELECT COUNT(*) as count FROM courses') as any[];
    const projectsCount = await query('SELECT COUNT(*) as count FROM projects') as any[];
    const ordersCount = await query('SELECT COUNT(*) as count FROM orders') as any[];

    // Fetch recent users
    const recentUsers = await query('SELECT * FROM users ORDER BY created_at DESC LIMIT 5') as any[];

    return {
        stats: {
            users: usersCount[0].count,
            courses: coursesCount[0].count,
            projects: projectsCount[0].count,
            orders: ordersCount[0].count
        },
        recentUsers
    };
}
