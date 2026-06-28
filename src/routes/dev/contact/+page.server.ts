import { fail } from '@sveltejs/kit';

export const actions = {
    submit: async ({ request }) => {
        const data = await request.formData();
        const name = data.get('name');
        const email = data.get('email');
        const service = data.get('service');
        const budget = data.get('budget');
        const message = data.get('message');

        if (!name || !email || !service || !message) {
            return fail(400, { message: 'Semua field bertanda * wajib diisi' });
        }

        // In a real app, you'd save this to the database or send an email
        console.log('Contact form submission:', { name, email, service, budget, message });

        return { success: 'Pesan Anda telah terkirim! Tim kami akan segera menghubungi Anda.' };
    }
};
