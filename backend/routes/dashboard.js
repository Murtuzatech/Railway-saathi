import { Router } from 'express'
import { requireAuth } from '../middleware/requireAuth.js'
import { findUserById } from '../users.js'
import { dashboardOptions } from '../data/dashboardOptions.js'

const router = Router()

// GET /api/dashboard - logged-in user and the 10 options
router.get('/', requireAuth, async (req, res) => {
  const user = await findUserById(req.userId)
  if (!user) {
    return res.status(401).json({ message: 'Account not found, please log in again' })
  }
  res.json({
    user: { id: user.id, name: user.name, email: user.email },
    options: dashboardOptions,
  })
})

export default router