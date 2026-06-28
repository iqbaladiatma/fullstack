import { query } from '$lib/server/db';
import { error } from '@sveltejs/kit';

export async function load({ params }) {
    const course = await query('SELECT * FROM courses WHERE slug = ?', [params.courseSlug]) as any[];
    if (!course || course.length === 0) throw error(404, 'Course not found');

    const chapter = await query('SELECT * FROM chapters WHERE course_id = ? AND slug = ?', [course[0].id, params.chapterSlug]) as any[];
    if (!chapter || chapter.length === 0) throw error(404, 'Chapter not found');

    const allChapters = await query('SELECT * FROM chapters WHERE course_id = ? ORDER BY sort_order ASC', [course[0].id]) as any[];

    return {
        course: course[0],
        chapter: chapter[0],
        allChapters
    };
}
