import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { findUserByEmail, createUser } from '../users.js'

const router = Router()

// Create a signed login token valid for 7 days
const makeToken = (user) =>
  jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' })

// Never send the password hash back to the browser
const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email })

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body
  if (!name || !email || !password || password.length < 8) {
    return res
      .status(400)
      .json({ message: 'Name, valid email and 8+ character password required' })
  }
  const cleanEmail = email.trim().toLowerCase()
  if (await findUserByEmail(cleanEmail)) {
    return res.status(409).json({ message: 'This email is already registered' })
  }
  // Hash the password; the real password is never stored
  const passwordHash = await bcrypt.hash(password, 10)
  const user = await createUser({ name: name.trim(), email: cleanEmail, passwordHash })
  res.status(201).json({ token: makeToken(user), user: publicUser(user) })
})

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body
  const user = await findUserByEmail((email || '').trim().toLowerCase())
  const ok = user && (await bcrypt.compare(password || '', user.passwordHash))
  // Same message for both cases so attackers cannot guess which emails exist
  if (!ok) return res.status(401).json({ message: 'Incorrect email or password' })
  res.json({ token: makeToken(user), user: publicUser(user) })
})

export default router