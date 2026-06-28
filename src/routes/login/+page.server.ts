import { fail, redirect } from '@sveltejs/kit';
import { query } from '$lib/server/db';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '$env/static/private';

export const actions = {
	default: async ({ request, cookies }) => {
		const data = await request.formData();
		const email = data.get('email');
		const password = data.get('password');

		if (!email || !password) {
			return fail(400, { email, error: 'Missing email or password' });
		}

		try {
			const users = await query('SELECT * FROM users WHERE email = ?', [email]) as any[];
			const user = users[0];

			if (!user || !bcrypt.compareSync(password.toString(), user.password)) {
				return fail(400, { email, error: 'Invalid credentials' });
			}

			const token = jwt.sign({ id: user.id, email: user.email, name: user.name, role: user.role }, JWT_SECRET || 'fallback_secret', { expiresIn: '7d' });

			cookies.set('token', token, {
				path: '/',
				httpOnly: true,
				sameSite: 'strict',
				secure: process.env.NODE_ENV === 'production',
				maxAge: 60 * 60 * 24 * 7 // 1 week
			});

			throw redirect(302, '/portfolio');
		} catch (error) {
			if (error.status === 302) throw error;
			console.error('Login error:', error);
			return fail(500, { error: 'Internal server error' });
		}
	}
};
