import { Router } from 'express'
import { requireAuth } from '../middleware/requireAuth.js'
import { createTrip, listTrips, deleteTrip } from '../trips.js'

const router = Router()

// Every route here needs a valid login token
router.use(requireAuth)

// Check that the text is a real calendar date like 2026-12-25
function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const d = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value
}

// GET /api/trips - my journeys
router.get('/', async (req, res) => {
  const trips = await listTrips(req.userId)
  res.json({ trips })
})

// POST /api/trips - add a journey
router.post('/', async (req, res) => {
  const trainNumber = String(req.body.trainNumber || '').trim()
  const trainName = String(req.body.trainName || '').trim()
  const fromStation = String(req.body.fromStation || '').trim()
  const toStation = String(req.body.toStation || '').trim()
  const travelDate = String(req.body.travelDate || '').trim()

  if (fromStation.length < 2 || fromStation.length > 100) {
    return res.status(400).json({ message: 'Enter the starting station (2 to 100 characters)' })
  }
  if (toStation.length < 2 || toStation.length > 100) {
    return res.status(400).json({ message: 'Enter the destination station (2 to 100 characters)' })
  }
  if (!isValidDate(travelDate)) {
    return res.status(400).json({ message: 'Choose a valid travel date' })
  }
  if (trainNumber && !/^[A-Za-z0-9]{1,10}$/.test(trainNumber)) {
    return res.status(400).json({ message: 'Train number can have only letters and digits (up to 10)' })
  }
  if (trainName.length > 100) {
    return res.status(400).json({ message: 'Train name is too long' })
  }

  const trip = await createTrip({ userId: req.userId, trainNumber, trainName, fromStation, toStation, travelDate })
  res.status(201).json({ trip })
})

// DELETE /api/trips/:id - remove one of my journeys
router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id)) return res.status(404).json({ message: 'Journey not found' })
  const removed = await deleteTrip(id, req.userId)
  if (!removed) return res.status(404).json({ message: 'Journey not found' })
  res.json({ message: 'Journey deleted' })
})

export default router