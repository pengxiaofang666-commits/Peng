import { Router, Request, Response } from 'express'
import { format, addDays, subDays } from 'date-fns'

const router = Router()

// Mock data generator
const generateTrendData = (days: number, baseAmount: number) => {
  const data = []
  for (let i = days; i >= 0; i--) {
    data.push({
      date: format(subDays(new Date(), i), 'yyyy-MM-dd'),
      amount: Math.floor(baseAmount + Math.random() * 200000 - 100000)
    })
  }
  return data
}

// GET /api/budget/overview
router.get('/overview', (req: Request, res: Response) => {
  const { activity_id, time_range, coupon_type } = req.query

  const total_budget = 10000000
  const consumed = 6500000
  const remaining = total_budget - consumed
  const consume_rate = consumed / total_budget

  res.json({
    total_budget,
    consumed,
    remaining,
    consume_rate,
    trend_data: generateTrendData(14, 500000)
  })
})

// GET /api/budget/prediction
router.get('/prediction', (req: Request, res: Response) => {
  const { activity_id, scenario = 'normal' } = req.query
  
  const depleteDate = addDays(new Date(), scenario === 'optimistic' ? 20 : scenario === 'pessimistic' ? 10 : 15)

  const forecast_curve = []
  let currentAmount = 6500000
  for (let i = 1; i <= 15; i++) {
    currentAmount += Math.floor(200000 + Math.random() * 50000)
    forecast_curve.push({
      date: format(addDays(new Date(), i), 'yyyy-MM-dd'),
      amount: currentAmount
    })
  }

  res.json({
    predicted_deplete_date: format(depleteDate, 'yyyy-MM-dd'),
    confidence_interval: {
      upper: forecast_curve.map(d => ({ date: d.date, amount: d.amount * 1.1 })),
      lower: forecast_curve.map(d => ({ date: d.date, amount: d.amount * 0.9 }))
    },
    forecast_curve
  })
})

// POST /api/budget/simulate
router.post('/simulate', (req: Request, res: Response) => {
  const { activity_id, parameters } = req.body
  
  const simulated_curve = []
  let currentAmount = 6500000
  const factor = parameters?.coupon_value ? parameters.coupon_value / 100 : 1
  
  for (let i = 1; i <= 15; i++) {
    currentAmount += Math.floor((200000 + Math.random() * 50000) * factor)
    simulated_curve.push({
      date: format(addDays(new Date(), i), 'yyyy-MM-dd'),
      amount: currentAmount
    })
  }

  res.json({
    simulated_curve,
    comparison: {
      original_deplete_days: 15,
      simulated_deplete_days: 15 / factor,
      savings: 500000 * factor
    }
  })
})

export default router
