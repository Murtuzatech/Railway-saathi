import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { requireAuth } from '../middleware/requireAuth.js'
import { findUserById, updateUserName, updatePasswordHash } from '../users.js'

const router = Router()

// Every route here needs a valid login token
router.use(requireAuth)

// Never send the password hash back to the browser
const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email, createdAt: u.createdAt })

// GET /api/account - the logged-in user's profile
router.get('/', async (req, res) => {
  const user = await findUserById(req.userId)
  if (!user) return res.status(401).json({ message: 'Account not found, please log in again' })
  res.json({ user: publicUser(user) })
})

// PUT /api/account/name - change display name
router.put('/name', async (req, res) => {
  const name = (req.body.name || '').trim()
  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({ message: 'Name must be 2 to 100 characters' })
  }
  const user = await updateUserName(req.userId, name)
  if (!user) return res.status(401).json({ message: 'Account not found, please log in again' })
  res.json({ user: publicUser(user) })
})

// PUT /api/account/password - change password (needs the current one)
router.put('/password', async (req, res) => {
  const { currentPassword, newPassword } = req.body
  if (!currentPassword || !newPassword || newPassword.length < 8) {
    return res.status(400).json({ message: 'Enter your current password and a new one of 8+ characters' })
  }
  const user = await findUserById(req.userId)
  if (!user) return res.status(401).json({ message: 'Account not found, please log in again' })

  const ok = await bcrypt.compare(currentPassword, user.passwordHash)
  if (!ok) return res.status(400).json({ message: 'Current password is incorrect' })

  const passwordHash = await bcrypt.hash(newPassword, 10)
  await updatePasswordHash(req.userId, passwordHash)
  res.json({ message: 'Password changed successfully' })
})

export default router