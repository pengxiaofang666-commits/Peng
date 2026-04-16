import { useState, useEffect } from 'react'
import ReactECharts from 'echarts-for-react'
import { Sliders, Lightbulb, TrendingDown, TrendingUp, AlertTriangle } from 'lucide-react'

export default function SimulationPanel() {
  const [params, setParams] = useState({
    threshold: 300,
    discount: 50,
    recommendLimit: 100,
    newCustomerBoost: 0
  })

  const [simData, setSimData] = useState<any>(null)

  // 模拟实时计算
  useEffect(() => {
    // 基准
    const baseBudget = 1000 // 万
    const baseGMV = 5000 // 万
    const baseUsers = 120 // 万

    // 变化逻辑
    const thresholdDelta = (params.threshold - 300) / 50 // 门槛每高50，消耗降5%
    const discountDelta = (params.discount - 50) / 10    // 减额每高10，消耗升8%
    const recLimitDelta = (100 - params.recommendLimit) / 10 // 推荐每限10%，消耗降2%
    
    const budgetChangePct = - (thresholdDelta * 5) + (discountDelta * 8) - (recLimitDelta * 2)
    const userChangePct = - (thresholdDelta * 3) + (discountDelta * 5) - (recLimitDelta * 1)
    const gmvChangePct = - (thresholdDelta * 2) + (discountDelta * 6) - (recLimitDelta * 0.5)

    setSimData({
      budgetChange: budgetChangePct.toFixed(1),
      userChange: userChangePct.toFixed(1),
      gmvChange: gmvChangePct.toFixed(1),
      isBudgetSafe: budgetChangePct < 0,
      riskLevel: budgetChangePct > 5 ? '高' : (budgetChangePct > 0 ? '中' : '低')
    })

  }, [params])

  const option = {
    tooltip: { trigger: 'axis' },
    legend: { data: ['当前预测曲线', '模拟调整后曲线'], bottom: 0 },
    grid: { left: '3%', right: '4%', bottom: '15%', top: '5%', containLabel: true },
    xAxis: { type: 'category', data: ['06-13', '06-14', '06-15', '06-16', '06-17', '06-18'] },
    yAxis: { type: 'value', name: '累计消耗(万)' },
    series: [
      {
        name: '当前预测曲线',
        type: 'line',
        data: [740, 872, 973, 1107, 1297, 1527],
        itemStyle: { color: '#9ca3af' },
        lineStyle: { type: 'dashed' }
      },
      {
        name: '模拟调整后曲线',
        type: 'line',
        data: [740, 850, 920, 1020, 1150, 1300].map(v => Math.round(v * (1 + parseFloat(simData?.budgetChange || '0') / 100))),
        itemStyle: { color: '#FF6B35' },
        smooth: true,
        areaStyle: { opacity: 0.1 }
      }
    ]
  }

  return (
    <div className="flex space-x-6 h-full">
      {/* 左侧参数区 */}
      <div className="w-1/3 bg-white p-6 rounded-xl shadow-sm overflow-y-auto border border-gray-100">
        <div className="flex items-center space-x-2 mb-6 text-primary border-b border-gray-100 pb-4">
          <Sliders className="w-5 h-5" />
          <h2 className="font-bold text-lg">沙盘模拟器</h2>
        </div>
        
        <div className="space-y-8">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-bold text-gray-700">用券门槛 (元)</label>
              <span className="text-sm text-blue-600 font-medium">{params.threshold} 元</span>
            </div>
            <input 
              type="range" min="200" max="500" step="10"
              value={params.threshold}
              onChange={(e) => setParams({...params, threshold: Number(e.target.value)})}
              className="w-full accent-blue-600"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1"><span>200</span><span>500</span></div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-bold text-gray-700">减免金额 (元)</label>
              <span className="text-sm text-blue-600 font-medium">{params.discount} 元</span>
            </div>
            <input 
              type="range" min="30" max="100" step="5"
              value={params.discount}
              onChange={(e) => setParams({...params, discount: Number(e.target.value)})}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1"><span>30</span><span>100</span></div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-bold text-gray-700">推荐渠道流量放量比例</label>
              <span className="text-sm text-blue-600 font-medium">{params.recommendLimit}%</span>
            </div>
            <input 
              type="range" min="50" max="150" step="10"
              value={params.recommendLimit}
              onChange={(e) => setParams({...params, recommendLimit: Number(e.target.value)})}
              className="w-full"
            />
            <div className="text-xs text-gray-500 mt-2 bg-gray-50 p-2 rounded">低于100%即为限流，高于100%为增量</div>
          </div>

          <div className="pt-4 border-t border-gray-100 flex space-x-3">
            <button className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
              保存为方案 A
            </button>
            <button className="flex-1 bg-white border border-gray-300 text-gray-700 py-2.5 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium" onClick={() => setParams({threshold: 300, discount: 50, recommendLimit: 100, newCustomerBoost: 0})}>
              重置
            </button>
          </div>
        </div>
      </div>

      {/* 右侧结果区 */}
      <div className="w-2/3 flex flex-col space-y-4">
        {/* 核心指标变化 */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 grid grid-cols-4 gap-4">
          <div>
            <div className="text-xs text-gray-500 mb-1">预测预算消耗变化</div>
            <div className={`text-xl font-bold flex items-center ${parseFloat(simData?.budgetChange) > 0 ? 'text-red-500' : 'text-green-500'}`}>
              {parseFloat(simData?.budgetChange) > 0 ? '+' : ''}{simData?.budgetChange}%
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-1">核销人数变化</div>
            <div className={`text-xl font-bold ${parseFloat(simData?.userChange) > 0 ? 'text-green-500' : 'text-orange-500'}`}>
              {parseFloat(simData?.userChange) > 0 ? '+' : ''}{simData?.userChange}%
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-1">预计 GMV 影响</div>
            <div className={`text-xl font-bold ${parseFloat(simData?.gmvChange) > 0 ? 'text-green-500' : 'text-orange-500'}`}>
              {parseFloat(simData?.gmvChange) > 0 ? '+' : ''}{simData?.gmvChange}%
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-1">超预算风险</div>
            <div className={`text-xl font-bold ${simData?.riskLevel === '高' ? 'text-red-500' : simData?.riskLevel === '中' ? 'text-orange-500' : 'text-green-500'}`}>
              {simData?.riskLevel}风险
            </div>
          </div>
        </div>

        {/* 策略建议 */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-5 rounded-xl shadow-sm border border-blue-100 flex items-start">
          <Lightbulb className="w-6 h-6 text-blue-600 mr-3 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-blue-900 mb-2">AI 策略建议</h4>
            <p className="text-sm text-blue-800 leading-relaxed">
              若将满 300 减 50 券门槛提升至 350 元，预计预算下降 8.2%，但核销人数下降 5.6%。
              <strong>若仅限制推荐渠道曝光（调至80%），预计预算下降 6.7%，对整体核销及GMV影响较小，优先建议执行。</strong>
            </p>
          </div>
        </div>

        {/* 曲线对比图 */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex-1">
          <h4 className="font-bold text-gray-800 mb-4 text-sm">消耗节奏对比预览</h4>
          <div className="h-[280px]">
            <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
          </div>
        </div>
      </div>
    </div>
  )
}
