import { Router } from 'express'
import { helpline, categories, note } from '../data/specialAssistanceData.js'

const router = Router()

// GET /api/special-assistance - public: static help information
router.get('/', (req, res) => {
  res.json({ helpline, categories, note })
})

export default router