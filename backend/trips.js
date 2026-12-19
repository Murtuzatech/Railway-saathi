import { pool } from './db.js'

// to_char keeps the date as plain text "YYYY-MM-DD", so time zones cannot shift it
const COLUMNS = `id, user_id, train_number, train_name, from_station, to_station,
  to_char(travel_date, 'YYYY-MM-DD') AS travel_date, created_at`

// Convert a database row to a plain object for the API
const toTrip = (r) => ({
  id: r.id,
  trainNumber: r.train_number || '',
  trainName: r.train_name || '',
  fromStation: r.from_station,
  toStation: r.to_station,
  travelDate: r.travel_date,
  createdAt: r.created_at,
})

export async function createTrip({ userId, trainNumber, trainName, fromStation, toStation, travelDate }) {
  const result = await pool.query(
    `INSERT INTO trips (user_id, train_number, train_name, from_station, to_station, travel_date)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING ${COLUMNS}`,
    [userId, trainNumber || null, trainName || null, fromStation, toStation, travelDate]
  )
  return toTrip(result.rows[0])
}

// Always filters by user_id, so one user never sees another user's trips
export async function listTrips(userId) {
  const result = await pool.query(
    `SELECT ${COLUMNS} FROM trips WHERE user_id = $1 ORDER BY travel_date ASC, id ASC`,
    [userId]
  )
  return result.rows.map(toTrip)
}

export async function deleteTrip(id, userId) {
  const result = await pool.query('DELETE FROM trips WHERE id = $1 AND user_id = $2 RETURNING id', [id, userId])
  return result.rowCount > 0
}