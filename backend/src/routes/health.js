import { Router } from 'express'
import { supabase } from '../lib/supabase.js'

const router = Router()

router.get('/', (req, res) => {
  res.json({
    status: 'ok',
    time: new Date().toISOString(),
    supabaseConfigured: Boolean(supabase),
  })
})

export default router
