import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

async function seedAdmin() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'fullstack'
    });

    const email = 'admin@gmail.com';
    const password = 'password';
    const hashedPassword = bcrypt.hashSync(password, 10);

    try {
        const [rows] = await connection.execute('SELECT * FROM users WHERE email = ?', [email]);
        
        if (rows.length > 0) {
            console.log('User already exists. Updating role to admin...');
            await connection.execute('UPDATE users SET role = "admin" WHERE email = ?', [email]);
        } else {
            console.log('Creating admin user...');
            await connection.execute(
                'INSERT INTO users (name, email, password, role, created_at, updated_at) VALUES (?, ?, ?, ?, NOW(), NOW())',
                ['Admin User', email, hashedPassword, 'admin']
            );
        }

        console.log('----------------------------------------');
        console.log('Admin Setup Complete');
        console.log('Email: ' + email);
        console.log('Password: ' + password);
        console.log('----------------------------------------');

    } catch (error) {
        console.error('Error seeding admin:', error);
    } finally {
        await connection.end();
    }
}

seedAdmin();
