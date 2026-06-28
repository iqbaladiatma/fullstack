import { query } from '$lib/server/db';
import { error, redirect, fail } from '@sveltejs/kit';

export async function load({ params, locals }) {
    const { slug } = params;
    const user = locals.user;

    const courses = await query(
        'SELECT * FROM courses WHERE slug = ? AND is_active = 1',
        [slug]
    ) as any[];

    if (courses.length === 0) {
        throw error(404, 'Course not found');
    }

    const course = courses[0];

    const chapters = await query(
        'SELECT * FROM chapters WHERE course_id = ? ORDER BY sort_order',
        [course.id]
    ) as any[];

    let isEnrolled = false;
    let progress = 0;

    if (user) {
        const enrollment = await query(
            'SELECT * FROM course_user WHERE user_id = ? AND course_id = ?',
            [user.id, course.id]
        ) as any[];

        if (enrollment.length > 0) {
            isEnrolled = true;
            
            // Calculate progress
            const totalChapters = chapters.length;
            const completedChapters = await query(`
                SELECT COUNT(*) as count 
                FROM chapter_user cu
                JOIN chapters ch ON cu.chapter_id = ch.id
                WHERE cu.user_id = ? AND ch.course_id = ? AND cu.is_completed = 1
            `, [user.id, course.id]) as any[];
            
            const completedCount = completedChapters[0].count;
            progress = totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;
        }
    }

    return {
        course,
        chapters,
        isEnrolled,
        progress,
        user
    };
}

export const actions = {
    enroll: async ({ request, locals, params }) => {
        if (!locals.user) {
            throw redirect(302, '/login');
        }

        const { slug } = params;
        const courses = await query('SELECT * FROM courses WHERE slug = ?', [slug]) as any[];
        
        if (courses.length === 0) {
            return fail(404, { error: 'Course not found' });
        }

        const course = courses[0];
        const user = locals.user;

        // Check if already enrolled
        const existing = await query(
            'SELECT * FROM course_user WHERE user_id = ? AND course_id = ?',
            [user.id, course.id]
        ) as any[];

        if (existing.length > 0) {
            return fail(400, { error: 'Already enrolled' });
        }

        if (course.price_idr === 0) {
            // Free enrollment
            await query(
                'INSERT INTO course_user (user_id, course_id, created_at, updated_at) VALUES (?, ?, NOW(), NOW())',
                [user.id, course.id]
            );
            throw redirect(302, `/academy/course/${slug}`);
        } else {
            // Paid enrollment - Redirect to checkout (store logic reused or specific payment page)
            // For now, let's just enroll them as if it was free for testing, or redirect to a payment page
            // In a real app, this would go to a payment gateway
            
            // Temporary: Auto-enroll for paid courses too for demo purposes if no payment gateway is set up
            // Or better, redirect to a "payment" page.
            // Let's redirect to a payment placeholder
             throw redirect(302, `/store/checkout?type=course&id=${course.id}`);
        }
    }
};
