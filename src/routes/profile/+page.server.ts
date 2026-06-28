export async function load() {
    // Mocked user profile
    const user = {
        name: 'Iqbal Adiatma',
        email: 'iqbal@example.com',
        bio: 'Fullstack Developer & Content Creator',
        avatar: null,
        joined_at: new Date('2023-01-01')
    };

    return {
        user
    };
}
