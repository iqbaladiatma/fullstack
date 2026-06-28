import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    port: parseInt(process.env.DB_PORT || '3306'),
};

async function listDbs() {
    let connection;
    try {
        connection = await mysql.createConnection(dbConfig);
        const [dbs] = await connection.execute('SHOW DATABASES');
        console.log('Databases found:');
        dbs.forEach(db => console.log(`- ${db.Database}`));
    } catch (error) {
        console.error('Error listing databases:', error);
    } finally {
        if (connection) await connection.end();
    }
}

listDbs();
