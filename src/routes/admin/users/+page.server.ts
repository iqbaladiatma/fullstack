import { query } from '$lib/server/db';
import { fail } from '@sveltejs/kit';

export async function load() {
    const users = await query('SELECT * FROM users ORDER BY created_at DESC') as any[];
    return { users };
}

export const actions = {
    updateRole: async ({ request, locals }) => {
        if (locals.user.role !== 'admin') return fail(403, { error: 'Unauthorized' });

        const data = await request.formData();
        const userId = data.get('user_id');
        const role = data.get('role');

        if (!userId || !role) return fail(400, { error: 'Missing data' });

        try {
            await query('UPDATE users SET role = ? WHERE id = ?', [role, userId]);
            return { success: true };
        } catch (error) {
            console.error('Update role error:', error);
            return fail(500, { error: 'Failed to update role' });
        }
    },
    deleteUser: async ({ request, locals }) => {
        if (locals.user.role !== 'admin') return fail(403, { error: 'Unauthorized' });

        const data = await request.formData();
        const userId = data.get('user_id');

        if (!userId) return fail(400, { error: 'Missing user ID' });

        // Prevent deleting self
        if (Number(userId) === locals.user.id) return fail(400, { error: 'Cannot delete yourself' });

        try {
            await query('DELETE FROM users WHERE id = ?', [userId]);
            return { success: true };
        } catch (error) {
            console.error('Delete user error:', error);
            return fail(500, { error: 'Failed to delete user' });
        }
    }
};
