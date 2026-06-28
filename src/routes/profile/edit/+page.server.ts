import { redirect, fail } from '@sveltejs/kit';
import { query } from '$lib/server/db';
import bcrypt from 'bcryptjs';

export async function load({ locals }) {
    if (!locals.user) {
        throw redirect(302, '/login');
    }
    return {
        user: locals.user
    };
}

export const actions = {
    updateProfile: async ({ request, locals }) => {
        if (!locals.user) {
            throw redirect(302, '/login');
        }

        const data = await request.formData();
        const name = data.get('name');
        const email = data.get('email');

        if (!name || !email) {
            return fail(400, { error: 'Name and email are required' });
        }

        try {
            await query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, locals.user.id]);
            // Note: In a real app, you'd update the JWT token here too if it contains user data
            return { success: true, message: 'Profile updated successfully' };
        } catch (error) {
            console.error('Update profile error:', error);
            return fail(500, { error: 'Failed to update profile' });
        }
    },
    updatePassword: async ({ request, locals }) => {
        if (!locals.user) {
            throw redirect(302, '/login');
        }

        const data = await request.formData();
        const currentPassword = data.get('current_password');
        const newPassword = data.get('new_password');
        const confirmPassword = data.get('confirm_password');

        if (!currentPassword || !newPassword || !confirmPassword) {
            return fail(400, { error: 'All password fields are required' });
        }

        if (newPassword !== confirmPassword) {
            return fail(400, { error: 'New passwords do not match' });
        }

        try {
            const users = await query('SELECT password FROM users WHERE id = ?', [locals.user.id]) as any[];
            const user = users[0];

            if (!bcrypt.compareSync(currentPassword.toString(), user.password)) {
                return fail(400, { error: 'Incorrect current password' });
            }

            const hashedPassword = bcrypt.hashSync(newPassword.toString(), 10);
            await query('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, locals.user.id]);

            return { success: true, message: 'Password updated successfully' };
        } catch (error) {
            console.error('Update password error:', error);
            return fail(500, { error: 'Failed to update password' });
        }
    }
};
