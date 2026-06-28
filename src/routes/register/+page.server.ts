import { fail, redirect } from '@sveltejs/kit';
import { query } from '$lib/server/db';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '$env/static/private';

export const actions = {
	default: async ({ request, cookies }) => {
		const data = await request.formData();
		const name = data.get('name');
		const email = data.get('email');
		const password = data.get('password');

		if (!name || !email || !password) {
			return fail(400, { error: 'All fields are required' });
		}

		try {
			// Check if user exists
			const existingUsers = await query('SELECT id FROM users WHERE email = ?', [email]) as any[];
			if (existingUsers.length > 0) {
				return fail(400, { email, error: 'Email already registered' });
			}

			// Hash password
			const hashedPassword = bcrypt.hashSync(password.toString(), 10);

			// Insert user
			const result = await query(
				'INSERT INTO users (name, email, password, created_at, updated_at) VALUES (?, ?, ?, NOW(), NOW())',
				[name, email, hashedPassword]
			) as any;

			const userId = result.insertId;

			// Create token
			const token = jwt.sign({ id: userId, email, name, role: 'user' }, JWT_SECRET || 'fallback_secret', { expiresIn: '7d' });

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
			console.error('Register error:', error);
			return fail(500, { error: 'Internal server error' });
		}
	}
};
