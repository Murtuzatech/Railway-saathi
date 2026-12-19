import { Router } from 'express'
import { contacts, situations, channels, note } from '../data/emergencyData.js'

const router = Router()

// GET /api/emergency - public on purpose: no login needed in an emergency
router.get('/', (req, res) => {
  res.json({ contacts, situations, channels, note })
})

export default router