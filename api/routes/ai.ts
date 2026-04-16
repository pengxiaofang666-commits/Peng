import { Router, Request, Response } from 'express'

const router = Router()

// POST /api/ai/chat
router.post('/chat', (req: Request, res: Response) => {
  const { message, context, history } = req.body

  let reply = '收到您的消息。目前预算消耗正常，您可以点击右侧"调参模拟"查看不同策略的预测效果。'
  let action = null

  if (message.includes('预测') || message.includes('预估')) {
    reply = '根据当前数据，预计预算将在15天后耗尽。我已经为您在右侧打开了【预测分析】面板，您可以查看具体趋势。'
    action = { type: 'SWITCH_TAB', payload: 'prediction' }
  } else if (message.includes('模拟') || message.includes('调参')) {
    reply = '好的，我为您切换到【调参模拟】面板，您可以在右侧调整券面额和发放节奏。'
    action = { type: 'SWITCH_TAB', payload: 'simulation' }
  } else if (message.includes('拆解') || message.includes('维度')) {
    reply = '这是按时间和渠道拆解的消耗数据，请在右侧【拆解分析】面板查看。'
    action = { type: 'SWITCH_TAB', payload: 'breakdown' }
  }

  setTimeout(() => {
    res.json({
      reply,
      action
    })
  }, 1000)
})

export default router
