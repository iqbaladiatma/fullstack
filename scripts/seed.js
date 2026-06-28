import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from the root directory
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    port: parseInt(process.env.DB_PORT || '3306'),
};

const database = process.env.DB_DATABASE || 'fullstack';

async function setupAndSeed() {
    let connection;
    try {
        console.log('Connecting to MySQL server...');
        connection = await mysql.createConnection(dbConfig);
        console.log('Connected to MySQL server.');

        // 1. Ensure Database exists
        console.log(`Ensuring database "${database}" exists...`);
        await connection.query(`CREATE DATABASE IF NOT EXISTS ${database}`);
        await connection.query(`USE ${database}`);
        console.log(`Using database "${database}".`);

        // 2. Create Tables
        console.log('Dropping existing tables...');
        await connection.execute('SET FOREIGN_KEY_CHECKS = 0');
        const tablesToDrop = [
            'halaqoh_downloads', 'certificates', 'experiences', 'skills', 'tools', 
            'professional_skills', 'technical_skills', 'services', 'products', 
            'chapters', 'courses', 'projects', 'users'
        ];
        for (const table of tablesToDrop) {
            await connection.execute(`DROP TABLE IF EXISTS ${table}`);
        }
        await connection.execute('SET FOREIGN_KEY_CHECKS = 1');

        console.log('Creating tables...');

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS users (
                id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL UNIQUE,
                email_verified_at TIMESTAMP NULL,
                password VARCHAR(255) NOT NULL,
                role ENUM('admin', 'user') DEFAULT 'user',
                avatar_url VARCHAR(255) NULL,
                wallet_address VARCHAR(255) NULL,
                remember_token VARCHAR(100) NULL,
                created_at TIMESTAMP NULL,
                updated_at TIMESTAMP NULL
            )
        `);

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS projects (
                id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                slug VARCHAR(255) NOT NULL UNIQUE,
                thumbnail VARCHAR(255) NULL,
                description TEXT NOT NULL,
                tech_stack JSON NOT NULL,
                demo_url VARCHAR(255) NULL,
                repo_url VARCHAR(255) NULL,
                is_featured TINYINT(1) DEFAULT 0,
                created_at TIMESTAMP NULL,
                updated_at TIMESTAMP NULL
            )
        `);

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS courses (
                id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                slug VARCHAR(255) NOT NULL UNIQUE,
                price_idr DECIMAL(10, 2) NOT NULL,
                thumbnail VARCHAR(255) NULL,
                description TEXT NOT NULL,
                level ENUM('beginner', 'intermediate', 'advanced') NOT NULL,
                is_published TINYINT(1) DEFAULT 0,
                is_active TINYINT(1) DEFAULT 1,
                created_at TIMESTAMP NULL,
                updated_at TIMESTAMP NULL
            )
        `);

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS chapters (
                id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                course_id BIGINT UNSIGNED NOT NULL,
                title VARCHAR(255) NOT NULL,
                slug VARCHAR(255) NOT NULL,
                description TEXT NULL,
                video_url VARCHAR(255) NOT NULL,
                video_provider ENUM('youtube', 'vimeo', 'bunnynet', 'self_hosted') NOT NULL,
                duration_minutes INT NULL,
                sort_order INT NOT NULL,
                is_published TINYINT(1) DEFAULT 1,
                created_at TIMESTAMP NULL,
                updated_at TIMESTAMP NULL,
                UNIQUE KEY chapters_course_id_slug_unique (course_id, slug),
                FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
            )
        `);

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS products (
                id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                slug VARCHAR(255) NOT NULL UNIQUE,
                description TEXT NOT NULL,
                price_idr DECIMAL(10, 2) NOT NULL,
                type ENUM('digital', 'physical') NOT NULL,
                image VARCHAR(255) NULL,
                stock_quantity INT DEFAULT 0,
                download_url VARCHAR(255) NULL,
                weight_grams DECIMAL(8, 2) NULL,
                is_active TINYINT(1) DEFAULT 1,
                created_at TIMESTAMP NULL,
                updated_at TIMESTAMP NULL
            )
        `);

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS services (
                id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                slug VARCHAR(255) NOT NULL UNIQUE,
                category VARCHAR(255) NOT NULL,
                description TEXT NOT NULL,
                features TEXT NULL,
                price_from DECIMAL(10, 2) NULL,
                price_to DECIMAL(10, 2) NULL,
                price_unit VARCHAR(255) DEFAULT 'project',
                icon VARCHAR(255) NULL,
                color VARCHAR(255) DEFAULT '#3B82F6',
                is_featured TINYINT(1) DEFAULT 0,
                is_active TINYINT(1) DEFAULT 1,
                sort_order INT DEFAULT 0,
                gallery JSON NULL,
                requirements TEXT NULL,
                deliverables TEXT NULL,
                estimated_days INT NULL,
                created_at TIMESTAMP NULL,
                updated_at TIMESTAMP NULL
            )
        `);

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS technical_skills (
                id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                level INT NOT NULL,
                icon VARCHAR(255) NULL,
                created_at TIMESTAMP NULL,
                updated_at TIMESTAMP NULL
            )
        `);

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS professional_skills (
                id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                created_at TIMESTAMP NULL,
                updated_at TIMESTAMP NULL
            )
        `);

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS tools (
                id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                icon VARCHAR(255) NULL,
                created_at TIMESTAMP NULL,
                updated_at TIMESTAMP NULL
            )
        `);

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS skills (
                id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                category VARCHAR(255) NOT NULL,
                level INT NOT NULL,
                icon VARCHAR(255) NULL,
                created_at TIMESTAMP NULL,
                updated_at TIMESTAMP NULL
            )
        `);

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS experiences (
                id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                company VARCHAR(255) NOT NULL,
                position VARCHAR(255) NOT NULL,
                description TEXT NULL,
                start_date DATE NOT NULL,
                end_date DATE NULL,
                is_current TINYINT(1) DEFAULT 0,
                created_at TIMESTAMP NULL,
                updated_at TIMESTAMP NULL
            )
        `);

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS certificates (
                id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                issuer VARCHAR(255) NOT NULL,
                issue_date DATE NOT NULL,
                credential_id VARCHAR(255) NULL,
                credential_url VARCHAR(255) NULL,
                created_at TIMESTAMP NULL,
                updated_at TIMESTAMP NULL
            )
        `);

        await connection.execute(`
            CREATE TABLE IF NOT EXISTS halaqoh_downloads (
                id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                school VARCHAR(255) NOT NULL,
                students_count INT NOT NULL,
                created_at TIMESTAMP NULL,
                updated_at TIMESTAMP NULL
            )
        `);

        // 3. Seed Data
        console.log('Seeding data...');

        // Users
        console.log('Seeding users...');
        await connection.execute('DELETE FROM users');
        await connection.execute(`
            INSERT INTO users (id, name, email, password, role, created_at, updated_at) VALUES
            (1, 'Admin Iqbal', 'admin@iqbal.world', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', NOW(), NOW()),
            (2, 'User Adi', 'user@iqbal.world', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user', NOW(), NOW())
        `);

        // Projects
        console.log('Seeding projects...');
        await connection.execute('DELETE FROM projects');
        const projects = [
            {
                title: 'Halaqoh App',
                slug: 'halaqoh-app',
                description: "Aplikasi manajemen tahfidz Al-Qur'an modern untuk pondok pesantren.",
                tech_stack: JSON.stringify(['Laravel', 'Livewire', 'Tailwind CSS', 'MySQL']),
                is_featured: 1
            },
            {
                title: 'E-Commerce Store',
                slug: 'e-commerce-store',
                description: 'Platform toko online dengan sistem pembayaran otomatis dan manajemen stok.',
                tech_stack: JSON.stringify(['SvelteKit', 'Node.js', 'MySQL', 'Tailwind']),
                is_featured: 1
            }
        ];
        for (const p of projects) {
            await connection.execute(
                'INSERT INTO projects (title, slug, description, tech_stack, is_featured, created_at, updated_at) VALUES (?, ?, ?, ?, ?, NOW(), NOW())',
                [p.title, p.slug, p.description, p.tech_stack, p.is_featured]
            );
        }

        // Courses
        console.log('Seeding courses...');
        await connection.execute('DELETE FROM courses');
        const courses = [
            {
                title: 'Fullstack Web Development with Laravel & Svelte',
                slug: 'fullstack-laravel-svelte',
                price_idr: 499000,
                description: 'Belajar membangun aplikasi web modern dari nol menggunakan Laravel dan Svelte.',
                level: 'intermediate',
                is_published: 1
            }
        ];
        for (const c of courses) {
            await connection.execute(
                'INSERT INTO courses (title, slug, price_idr, description, level, is_published, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())',
                [c.title, c.slug, c.price_idr, c.description, c.level, c.is_published]
            );
        }

        // Chapters
        console.log('Seeding chapters...');
        await connection.execute('DELETE FROM chapters');
        const [courseRows] = await connection.execute('SELECT id FROM courses');
        for (const course of courseRows) {
            await connection.execute(
                'INSERT INTO chapters (course_id, title, slug, video_url, video_provider, sort_order, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())',
                [course.id, 'Introduction', 'intro', 'https://youtube.com/watch?v=1', 'youtube', 1]
            );
        }

        // Technical Skills
        console.log('Seeding technical skills...');
        await connection.execute('DELETE FROM technical_skills');
        const techSkills = [
            { name: 'Laravel', level: 90, icon: 'laravel' },
            { name: 'SvelteKit', level: 85, icon: 'svelte' },
            { name: 'Flutter', level: 80, icon: 'flutter' },
            { name: 'MySQL', level: 85, icon: 'mysql' },
            { name: 'Tailwind CSS', level: 90, icon: 'tailwind' }
        ];
        for (const s of techSkills) {
            await connection.execute(
                'INSERT INTO technical_skills (name, level, icon, created_at, updated_at) VALUES (?, ?, ?, NOW(), NOW())',
                [s.name, s.level, s.icon]
            );
        }

        // Professional Skills
        console.log('Seeding professional skills...');
        await connection.execute('DELETE FROM professional_skills');
        const profSkills = ['Teamwork', 'Problem Solving', 'Communication', 'Project Management'];
        for (const s of profSkills) {
            await connection.execute(
                'INSERT INTO professional_skills (name, created_at, updated_at) VALUES (?, NOW(), NOW())',
                [s]
            );
        }

        // Tools
        console.log('Seeding tools...');
        await connection.execute('DELETE FROM tools');
        const tools = [
            { name: 'VS Code', icon: 'vscode' },
            { name: 'Git', icon: 'git' },
            { name: 'Docker', icon: 'docker' },
            { name: 'Postman', icon: 'postman' }
        ];
        for (const t of tools) {
            await connection.execute(
                'INSERT INTO tools (name, icon, created_at, updated_at) VALUES (?, ?, NOW(), NOW())',
                [t.name, t.icon]
            );
        }

        // Skills (legacy/other)
        console.log('Seeding skills...');
        await connection.execute('DELETE FROM skills');
        const skills = [
            { name: 'PHP', category: 'Backend', level: 90 },
            { name: 'JavaScript', category: 'Frontend', level: 85 }
        ];
        for (const sk of skills) {
            await connection.execute(
                'INSERT INTO skills (name, category, level, created_at, updated_at) VALUES (?, ?, ?, NOW(), NOW())',
                [sk.name, sk.category, sk.level]
            );
        }

        console.log('Database setup and seeded successfully!');
    } catch (error) {
        console.error('Error during setup and seed:', error);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

setupAndSeed();
