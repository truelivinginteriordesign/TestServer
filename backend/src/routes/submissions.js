import { Router } from 'express'
import { supabase } from '../lib/supabase.js'

const router = Router()

router.use((req, res, next) => {
  if (!supabase) {
    return res.status(503).json({ error: 'Supabase is not configured on the server' })
  }
  next()
})

const REQUIRED_FIELDS = ['full_name', 'email', 'phone', 'subject', 'message']

// GET /api/submissions
router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('contact_submissions')
    .select('*')
    .order('id', { ascending: false })
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

// POST /api/submissions { full_name, email, phone, subject, message }
router.post('/', async (req, res) => {
  const body = req.body || {}
  const missing = REQUIRED_FIELDS.filter((field) => !String(body[field] || '').trim())
  if (missing.length) {
    return res.status(400).json({ error: `Missing required fields: ${missing.join(', ')}` })
  }

  const record = Object.fromEntries(
    REQUIRED_FIELDS.map((field) => [field, String(body[field]).trim()])
  )

  const { data, error } = await supabase
    .from('contact_submissions')
    .insert(record)
    .select()
    .single()
  if (error) return res.status(500).json({ error: error.message })
  res.status(201).json(data)
})

export default router
