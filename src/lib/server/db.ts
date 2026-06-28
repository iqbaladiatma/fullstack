import mysql from 'mysql2/promise';
import { DATABASE_URL } from '$env/static/private';

// Create the connection pool. The pool-specific settings are the defaults
export const pool = mysql.createPool(DATABASE_URL);

// Helper function to execute queries
export async function query(sql: string, params: any[] = []) {
    const [results] = await pool.execute(sql, params);
    return results;
}
