import { pool } from './db.js'

// Convert a database row to a plain object for the API
const toTicket = (r) => ({
  id: r.id,
  userId: r.user_id,
  originalName: r.original_name,
  storedName: r.stored_name,
  mimeType: r.mime_type,
  sizeBytes: r.size_bytes,
  uploadedAt: r.uploaded_at,
})

export async function createTicket({ userId, originalName, storedName, mimeType, sizeBytes }) {
  const result = await pool.query(
    `INSERT INTO tickets (user_id, original_name, stored_name, mime_type, size_bytes)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [userId, originalName, storedName, mimeType, sizeBytes]
  )
  return toTicket(result.rows[0])
}

export async function listTickets(userId) {
  const result = await pool.query(
    'SELECT * FROM tickets WHERE user_id = $1 ORDER BY uploaded_at DESC',
    [userId]
  )
  return result.rows.map(toTicket)
}

// Always filters by user_id, so one user can never read another user's ticket
export async function getTicket(id, userId) {
  const result = await pool.query('SELECT * FROM tickets WHERE id = $1 AND user_id = $2', [id, userId])
  return result.rows[0] ? toTicket(result.rows[0]) : null
}

export async function deleteTicket(id, userId) {
  const result = await pool.query('DELETE FROM tickets WHERE id = $1 AND user_id = $2 RETURNING *', [id, userId])
  return result.rows[0] ? toTicket(result.rows[0]) : null
}