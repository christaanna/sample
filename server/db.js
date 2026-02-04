import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

// Create a new pool using environment variables
// Expects DATABASE_URL or individual PG* vars in .env
const pool = new Pool({
    user: process.env.PGUSER || 'postgres',
    host: process.env.PGHOST || 'localhost',
    database: process.env.PGDATABASE || 'vorcas_chat',
    password: process.env.PGPASSWORD,
    port: process.env.PGPORT || 5432,
});

export default {
    query: (text, params) => pool.query(text, params),
};
