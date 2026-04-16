import { Router, Request, Response } from 'express'
import { addHours } from 'date-fns'

const router = Router()

// POST /api/share/create
router.post('/create', (req: Request, res: Response) => {
  const { activity_id, expires_in, password, permissions } = req.body

  const share_id = Math.random().toString(36).substring(7)
  
  res.json({
    share_url: `https://example.com/share/${share_id}`,
    share_id
  })
})

export default router
