import { Router } from 'express'
import { requireAuth } from '../middleware/requireAuth.js'
import { askGemini } from '../services/gemini.js'

const router = Router()

// Every route here needs a valid login token
router.use(requireAuth)

const MAX_MESSAGES = 10 // how many recent messages are sent to the AI
const MAX_TEXT = 1000 // maximum characters in one message
const LIMIT_PER_MINUTE = 10

// Simple in-memory rate limit: protects your free AI quota
const recent = new Map()
function tooMany(userId) {
  const now = Date.now()
  const times = (recent.get(userId) || []).filter((t) => now - t < 60_000)
  if (times.length >= LIMIT_PER_MINUTE) return true
  times.push(now)
  recent.set(userId, times)
  return false
}

// POST /api/ai/chat - body: { messages: [{ role: 'user' | 'assistant', text }] }
router.post('/chat', async (req, res) => {
  if (tooMany(req.userId)) {
    return res.status(429).json({ message: 'Too many messages. Please wait a minute and try again.' })
  }

  // Clean the incoming list: only valid roles, trimmed text, last few messages
  const raw = Array.isArray(req.body.messages) ? req.body.messages : []
  let messages = raw
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string')
    .map((m) => ({ role: m.role, text: m.text.trim().slice(0, MAX_TEXT) }))
    .filter((m) => m.text)
    .slice(-MAX_MESSAGES)

  // The conversation must start with a user message and end with one
  while (messages.length && messages[0].role !== 'user') messages.shift()
  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    return res.status(400).json({ message: 'Please type a message first.' })
  }

  try {
    const reply = await askGemini(messages)
    res.json({ reply })
  } catch (err) {
    if (err.message === 'CONFIG') {
      return res.status(500).json({ message: 'AI is not set up on the server yet.' })
    }
    if (err.message === 'BUSY') {
      return res.status(429).json({ message: 'The AI is busy right now. Please try again in a minute.' })
    }
    res.status(502).json({ message: 'The AI could not answer. Please try again.' })
  }
})

export default router