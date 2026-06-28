import { query } from '$lib/server/db';
import { fail } from '@sveltejs/kit';

export async function load() {
    const courses = await query('SELECT * FROM courses ORDER BY created_at DESC') as any[];
    return { courses };
}

export const actions = {
    toggleActive: async ({ request, locals }) => {
        if (locals.user.role !== 'admin') return fail(403, { error: 'Unauthorized' });

        const data = await request.formData();
        const courseId = data.get('course_id');
        const isActive = data.get('is_active') === 'true';

        try {
            await query('UPDATE courses SET is_active = ? WHERE id = ?', [isActive ? 1 : 0, courseId]);
            return { success: true };
        } catch (error) {
            return fail(500, { error: 'Failed to update status' });
        }
    },
    delete: async ({ request, locals }) => {
        if (locals.user.role !== 'admin') return fail(403, { error: 'Unauthorized' });

        const data = await request.formData();
        const courseId = data.get('course_id');

        try {
            await query('DELETE FROM courses WHERE id = ?', [courseId]);
            return { success: true };
        } catch (error) {
            return fail(500, { error: 'Failed to delete course' });
        }
    }
};
