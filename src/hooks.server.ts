import type { Handle } from '@sveltejs/kit';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '$env/static/private';
import { building } from '$app/environment';

export const handle: Handle = async ({ event, resolve }) => {
	if (building) {
		return await resolve(event);
	}
	const token = event.cookies.get('token');

	if (token) {
		try {
			const user = jwt.verify(token, JWT_SECRET || 'fallback_secret_key_change_me');
			event.locals.user = user;
		} catch (err) {
			event.cookies.delete('token', { path: '/' });
		}
	}

	const response = await resolve(event);
	return response;
};
