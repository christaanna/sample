import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Client } = pg;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function initDb() {
    try {
        // Step 1: Create Database if not exists
        console.log("Checking database...");
        const client = new Client({
            user: process.env.PGUSER,
            host: process.env.PGHOST,
            database: 'postgres', // Connect to default DB
            password: process.env.PGPASSWORD,
            port: process.env.PGPORT,
        });

        await client.connect();

        const res = await client.query(`SELECT 1 FROM pg_database WHERE datname = '${process.env.PGDATABASE}'`);
        if (res.rowCount === 0) {
            console.log(`Database ${process.env.PGDATABASE} not found. Creating...`);
            await client.query(`CREATE DATABASE ${process.env.PGDATABASE}`);
            console.log("Database created.");
        } else {
            console.log("Database already exists.");
        }
        await client.end();

        // Step 2: Run Schema
        // We import the pool from db.js which connects to the TARGET database
        // Dynamic import to ensure it picks up the env vars effectively if needed, 
        // though strictly speaking we can just use a new Client for the target DB too.
        console.log("Applying schema...");

        const targetDbClient = new Client({
            user: process.env.PGUSER,
            host: process.env.PGHOST,
            database: process.env.PGDATABASE,
            password: process.env.PGPASSWORD,
            port: process.env.PGPORT,
        });
        await targetDbClient.connect();

        const schemaPath = path.join(__dirname, 'schema.sql');
        const schemaSql = fs.readFileSync(schemaPath, 'utf8');

        await targetDbClient.query(schemaSql);
        console.log('Schema applied successfully!');
        await targetDbClient.end();

        process.exit(0);
    } catch (err) {
        console.error('Error initializing database:', err);
        process.exit(1);
    }
}

initDb();
