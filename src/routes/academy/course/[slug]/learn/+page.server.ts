import { query } from '$lib/server/db';
import { error, redirect } from '@sveltejs/kit';

export async function load({ params, locals }) {
    const { slug } = params;
    const user = locals.user;

    if (!user) {
        throw redirect(302, `/login?redirectTo=/academy/course/${slug}/learn`);
    }

    // Fetch course
    const courses = await query(
        'SELECT * FROM courses WHERE slug = ? AND is_active = 1',
        [slug]
    ) as any[];

    if (courses.length === 0) {
        throw error(404, 'Course not found');
    }

    const course = courses[0];

    // Check enrollment
    const enrollment = await query(
        'SELECT * FROM course_user WHERE user_id = ? AND course_id = ?',
        [user.id, course.id]
    ) as any[];

    if (enrollment.length === 0) {
        throw redirect(302, `/academy/course/${slug}`);
    }

    // Fetch chapters
    const chapters = await query(
        'SELECT * FROM chapters WHERE course_id = ? ORDER BY sort_order',
        [course.id]
    ) as any[];

    // Fetch user progress (completed chapters)
    const completedChapters = await query(
        'SELECT chapter_id FROM chapter_user WHERE user_id = ? AND is_completed = 1',
        [user.id]
    ) as any[];
    
    const completedChapterIds = new Set(completedChapters.map((c: any) => c.chapter_id));

    return {
        course,
        chapters,
        completedChapterIds,
        user
    };
}

export const actions = {
    toggleComplete: async ({ request, locals }) => {
        if (!locals.user) return;

        const data = await request.formData();
        const chapterId = data.get('chapter_id');
        const isCompleted = data.get('is_completed') === 'true';

        if (isCompleted) {
            // Mark as completed
            // Check if already exists to avoid duplicates (though ON DUPLICATE KEY UPDATE is better, simple check here)
            const existing = await query('SELECT * FROM chapter_user WHERE user_id = ? AND chapter_id = ?', [locals.user.id, chapterId]) as any[];
            if (existing.length === 0) {
                await query('INSERT INTO chapter_user (user_id, chapter_id, is_completed, created_at, updated_at) VALUES (?, ?, 1, NOW(), NOW())', [locals.user.id, chapterId]);
            } else {
                await query('UPDATE chapter_user SET is_completed = 1, updated_at = NOW() WHERE user_id = ? AND chapter_id = ?', [locals.user.id, chapterId]);
            }
        } else {
            // Mark as incomplete
            await query('UPDATE chapter_user SET is_completed = 0, updated_at = NOW() WHERE user_id = ? AND chapter_id = ?', [locals.user.id, chapterId]);
        }

        return { success: true };
    }
};
