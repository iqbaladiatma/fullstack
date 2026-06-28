import { query } from '$lib/server/db';
import { redirect } from '@sveltejs/kit';

export async function load({ locals }) {
    if (!locals.user) {
        throw redirect(302, '/login');
    }

    const userId = locals.user.id;

    // Fetch enrolled courses
    const enrolledCourses = await query(`
        SELECT c.*, cu.created_at as enrolled_at
        FROM courses c
        JOIN course_user cu ON c.id = cu.course_id
        WHERE cu.user_id = ?
        ORDER BY cu.created_at DESC
    `, [userId]) as any[];

    const enrolledCoursesWithProgress = await Promise.all(enrolledCourses.map(async (course) => {
        // Get total chapters
        const chapters = await query('SELECT id FROM chapters WHERE course_id = ?', [course.id]) as any[];
        const totalChapters = chapters.length;

        // Get completed chapters
        const completedChapters = await query(`
            SELECT COUNT(*) as count 
            FROM chapter_user cu
            JOIN chapters ch ON cu.chapter_id = ch.id
            WHERE cu.user_id = ? AND ch.course_id = ? AND cu.is_completed = 1
        `, [userId, course.id]) as any[];
        
        const completedCount = completedChapters[0].count;
        const progress = totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;

        return {
            ...course,
            progress
        };
    }));

    const inProgressCourses = enrolledCoursesWithProgress.filter(c => c.progress < 100);
    const completedCourses = enrolledCoursesWithProgress.filter(c => c.progress === 100);

    return {
        enrolledCoursesWithProgress,
        inProgressCourses,
        completedCourses,
        user: locals.user
    };
}
