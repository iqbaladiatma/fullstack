import { fail } from '@sveltejs/kit';

export const actions = {
    submit: async ({ request }) => {
        const data = await request.formData();
        const name = data.get('name');
        const school = data.get('school');
        const studentsCount = data.get('studentsCount');

        if (!name || !school || !studentsCount) {
            return fail(400, { message: 'Semua field wajib diisi' });
        }

        // In a real app, you'd save this to the database
        console.log('Halaqoh App download request:', { name, school, studentsCount });

        // Redirect to the actual APK file or show a success message
        return { success: 'Terima kasih! Download akan segera dimulai.', downloadUrl: '/downloads/halaqoh-sample.apk' };
    }
};
