// Load .env here too, because imports run before server.js calls dotenv.config()
import 'dotenv/config'
import pg from 'pg'

const { Pool } = pg

// One shared pool of database connections
export const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
})

// Creates the tables if they do not exist yet
export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `)

  // One row per uploaded ticket file
  await pool.query(`
    CREATE TABLE IF NOT EXISTS tickets (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      original_name TEXT NOT NULL,
      stored_name TEXT NOT NULL,
      mime_type VARCHAR(100) NOT NULL,
      size_bytes INTEGER NOT NULL,
      uploaded_at TIMESTAMP DEFAULT NOW()
    )
  `)

  // One row per journey the user adds in My Travel
  await pool.query(`
    CREATE TABLE IF NOT EXISTS trips (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      train_number VARCHAR(10),
      train_name VARCHAR(100),
      from_station VARCHAR(100) NOT NULL,
      to_station VARCHAR(100) NOT NULL,
      travel_date DATE NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `)
}