import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

async function setupDatabase() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'fullstack'
    });

    try {
        console.log('Creating tables...');

        // Check users table schema to match foreign keys
        const [usersSchema] = await connection.execute("SHOW COLUMNS FROM users LIKE 'id'");
        const userIdType = usersSchema[0].Type; // e.g. 'int(11)' or 'bigint(20) unsigned'
        const isUnsigned = userIdType.includes('unsigned');
        const isBigInt = userIdType.includes('bigint');

        const idDef = isBigInt ? 'BIGINT' : 'INT';
        const unsignedDef = isUnsigned ? 'UNSIGNED' : '';
        const fkDef = `${idDef} ${unsignedDef}`.trim();

        console.log(`Detected users.id type: ${userIdType}. Using FK definition: ${fkDef}`);

        // Portfolio Settings
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS portfolio_settings (
                id ${idDef} ${unsignedDef} AUTO_INCREMENT PRIMARY KEY,
                setting_key VARCHAR(255) NOT NULL UNIQUE,
                setting_value TEXT,
                is_active BOOLEAN DEFAULT 1,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);

        // Projects
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS projects (
                id ${idDef} ${unsignedDef} AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                slug VARCHAR(255) NOT NULL UNIQUE,
                description TEXT,
                image_url VARCHAR(255),
                demo_url VARCHAR(255),
                repo_url VARCHAR(255),
                is_active BOOLEAN DEFAULT 1,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);

        // Courses
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS courses (
                id ${idDef} ${unsignedDef} AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                slug VARCHAR(255) NOT NULL UNIQUE,
                description TEXT,
                thumbnail_url VARCHAR(255),
                price_idr DECIMAL(10, 2) DEFAULT 0,
                level ENUM('beginner', 'intermediate', 'advanced') DEFAULT 'beginner',
                is_active BOOLEAN DEFAULT 1,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);

        // Chapters
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS chapters (
                id ${idDef} ${unsignedDef} AUTO_INCREMENT PRIMARY KEY,
                course_id ${fkDef} NOT NULL,
                title VARCHAR(255) NOT NULL,
                description TEXT,
                video_url VARCHAR(255),
                content TEXT,
                sort_order INT DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
            )
        `);

        // Course User (Enrollments)
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS course_user (
                id ${idDef} ${unsignedDef} AUTO_INCREMENT PRIMARY KEY,
                user_id ${fkDef} NOT NULL,
                course_id ${fkDef} NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
                UNIQUE KEY unique_enrollment (user_id, course_id)
            )
        `);

        // Chapter User (Progress)
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS chapter_user (
                id ${idDef} ${unsignedDef} AUTO_INCREMENT PRIMARY KEY,
                user_id ${fkDef} NOT NULL,
                chapter_id ${fkDef} NOT NULL,
                is_completed BOOLEAN DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE,
                UNIQUE KEY unique_progress (user_id, chapter_id)
            )
        `);

        // Products (Store)
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS products (
                id ${idDef} ${unsignedDef} AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                slug VARCHAR(255) NOT NULL UNIQUE,
                description TEXT,
                price_idr DECIMAL(10, 2) NOT NULL,
                type ENUM('digital', 'physical') DEFAULT 'digital',
                image VARCHAR(255),
                stock_quantity INT DEFAULT 0,
                is_active BOOLEAN DEFAULT 1,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);

        // Orders
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS orders (
                id ${idDef} ${unsignedDef} AUTO_INCREMENT PRIMARY KEY,
                user_id ${fkDef} NOT NULL,
                status ENUM('pending', 'completed', 'cancelled') DEFAULT 'pending',
                total_amount DECIMAL(10, 2) NOT NULL,
                payment_status ENUM('pending', 'paid', 'failed') DEFAULT 'pending',
                payment_method VARCHAR(50),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);

        // Order Items
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS order_items (
                id ${idDef} ${unsignedDef} AUTO_INCREMENT PRIMARY KEY,
                order_id ${fkDef} NOT NULL,
                product_id ${fkDef} NOT NULL,
                product_type ENUM('course', 'product') NOT NULL,
                quantity INT DEFAULT 1,
                price DECIMAL(10, 2) NOT NULL,
                subtotal DECIMAL(10, 2) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
            )
        `);

        console.log('Tables created successfully!');

    } catch (error) {
        console.error('Error creating tables:', error);
    } finally {
        await connection.end();
    }
}

setupDatabase();
