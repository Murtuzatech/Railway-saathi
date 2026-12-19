import { Router } from 'express'
import multer from 'multer'
import crypto from 'crypto'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { requireAuth } from '../middleware/requireAuth.js'
import { createTicket, listTickets, getTicket, deleteTicket } from '../tickets.js'

const router = Router()

// Files are saved in backend/uploads (not committed to git)
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const UPLOAD_DIR = path.join(__dirname, '..', 'uploads')
fs.mkdirSync(UPLOAD_DIR, { recursive: true })

// Allowed types and the extension we choose ourselves
const EXTENSIONS = {
  'application/pdf': '.pdf',
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
}

const MAX_SIZE = 5 * 1024 * 1024 // 5 MB

const upload = multer({
  storage: multer.diskStorage({
    destination: UPLOAD_DIR,
    // Random file name: the user's file name is never used on disk
    filename: (req, file, cb) => cb(null, crypto.randomUUID() + EXTENSIONS[file.mimetype]),
  }),
  limits: { fileSize: MAX_SIZE },
  fileFilter: (req, file, cb) => {
    if (EXTENSIONS[file.mimetype]) cb(null, true)
    else cb(new Error('TYPE'))
  },
})

// Every route here needs a valid login token
router.use(requireAuth)

// Hide the stored file name from the browser
const publicTicket = (t) => ({
  id: t.id,
  originalName: t.originalName,
  mimeType: t.mimeType,
  sizeBytes: t.sizeBytes,
  uploadedAt: t.uploadedAt,
})

// GET /api/tickets - my uploaded tickets
router.get('/', async (req, res) => {
  const tickets = await listTickets(req.userId)
  res.json({ tickets: tickets.map(publicTicket) })
})

// POST /api/tickets - upload one ticket (form field name: "ticket")
router.post('/', (req, res) => {
  upload.single('ticket')(req, res, async (err) => {
    if (err) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ message: 'File is too large. Maximum size is 5 MB.' })
      }
      if (err.message === 'TYPE') {
        return res.status(400).json({ message: 'Please upload a PDF, JPG, PNG or WEBP file.' })
      }
      return res.status(400).json({ message: 'Upload failed. Please try again.' })
    }
    if (!req.file) return res.status(400).json({ message: 'No file received' })

    try {
      const ticket = await createTicket({
        userId: req.userId,
        originalName: req.file.originalname.slice(0, 200),
        storedName: req.file.filename,
        mimeType: req.file.mimetype,
        sizeBytes: req.file.size,
      })
      res.status(201).json({ ticket: publicTicket(ticket) })
    } catch {
      // Database failed: remove the file so no orphan is left on disk
      fs.unlink(req.file.path, () => {})
      res.status(500).json({ message: 'Could not save the ticket' })
    }
  })
})

// GET /api/tickets/:id/file - only the owner can open the file
router.get('/:id/file', async (req, res) => {
  const ticket = await getTicket(Number(req.params.id), req.userId)
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' })
  res.type(ticket.mimeType)
  res.sendFile(path.join(UPLOAD_DIR, ticket.storedName), (err) => {
    if (err && !res.headersSent) res.status(404).json({ message: 'File is missing on the server' })
  })
})

// DELETE /api/tickets/:id - remove the record and the file
router.delete('/:id', async (req, res) => {
  const ticket = await deleteTicket(Number(req.params.id), req.userId)
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' })
  fs.unlink(path.join(UPLOAD_DIR, ticket.storedName), () => {})
  res.json({ message: 'Ticket deleted' })
})

export default router