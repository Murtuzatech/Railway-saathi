import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import dashboardRoutes from './routes/dashboard.js'
import accountRoutes from './routes/account.js'
import ticketRoutes from './routes/tickets.js'
import tripRoutes from './routes/trips.js'
import aiRoutes from './routes/ai.js'
import emergencyRoutes from './routes/emergency.js'
import specialAssistanceRoutes from './routes/specialAssistance.js'
import { initDb } from './db.js'

// Load values from the .env file
dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Allow the React app to call this server
app.use(cors({ origin: process.env.CLIENT_URL }))

// Let the server read JSON sent in request bodies
app.use(express.json())

// Simple test route to check the server is alive
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'RailwaySaathi API' })
})

// Register and login routes
app.use('/api/auth', authRoutes)

// Dashboard route (needs login)
app.use('/api/dashboard', dashboardRoutes)

// My Account routes (need login)
app.use('/api/account', accountRoutes)

// Ticket upload routes (need login)
app.use('/api/tickets', ticketRoutes)

// My Travel routes (need login)
app.use('/api/trips', tripRoutes)

// AI assistant routes (need login)
app.use('/api/ai', aiRoutes)

// Emergency info (public, no login)
app.use('/api/emergency', emergencyRoutes)

// Special assistance info (public, no login)
app.use('/api/special-assistance', specialAssistanceRoutes)

// Connect to the database first, then start the server
initDb()
  .then(() => {
    console.log('Database connected')
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
    })
  })
  .catch((err) => {
    console.error('Database connection failed:', err.message)
    process.exit(1)
  })