import { pool } from './db.js'

// Convert a database row to the shape the rest of the code uses
const toUser = (row) =>
  row
    ? {
        id: row.id,
        name: row.name,
        email: row.email,
        passwordHash: row.password_hash,
        createdAt: row.created_at,
      }
    : null

export async function findUserByEmail(email) {
  const result = await pool.query('SELECT * FROM users WHERE email = $1', [email])
  return toUser(result.rows[0])
}

export async function findUserById(id) {
  const result = await pool.query('SELECT * FROM users WHERE id = $1', [id])
  return toUser(result.rows[0])
}

export async function createUser({ name, email, passwordHash }) {
  const result = await pool.query(
    'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING *',
    [name, email, passwordHash]
  )
  return toUser(result.rows[0])
}

// Change the display name of a user
export async function updateUserName(id, name) {
  const result = await pool.query('UPDATE users SET name = $1 WHERE id = $2 RETURNING *', [name, id])
  return toUser(result.rows[0])
}

// Replace the stored password hash of a user
export async function updatePasswordHash(id, passwordHash) {
  await pool.query('UPDATE users SET password_hash = $1 WHERE id = $2', [passwordHash, id])
}