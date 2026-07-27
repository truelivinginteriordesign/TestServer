import { Router } from 'express'
import { supabase } from '../lib/supabase.js'

const router = Router()

router.use((req, res, next) => {
  if (!supabase) {
    return res.status(503).json({ error: 'Supabase is not configured on the server' })
  }
  next()
})

// GET /api/items
router.get('/', async (req, res) => {
  const { data, error } = await supabase.from('items').select('*').order('id', { ascending: false })
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

// POST /api/items { name: string }
router.post('/', async (req, res) => {
  const { name } = req.body
  if (!name || typeof name !== 'string') {
    return res.status(400).json({ error: 'name is required' })
  }
  const { data, error } = await supabase.from('items').insert({ name }).select().single()
  if (error) return res.status(500).json({ error: error.message })
  res.status(201).json(data)
})

// DELETE /api/items/:id
router.delete('/:id', async (req, res) => {
  const { id } = req.params
  const { error } = await supabase.from('items').delete().eq('id', id)
  if (error) return res.status(500).json({ error: error.message })
  res.status(204).end()
})

export default router
