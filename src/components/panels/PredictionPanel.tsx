import { useEffect, useState } from 'react'
import ReactECharts from 'echarts-for-react'
import { BrainCircuit, Info, Target, TrendingUp, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react'

export default function PredictionPanel() {
  const [data, setData] = useState<any>(null)
  const [showBasis, setShowBasis] = useState(true)

  useEffect(() => {
    fetch('/api/budget/prediction')
      .then(res => res.json())
      .then(setData)
  }, [])

  if (!data) return <div>加载中...</div>

  // 1. 预测结果总览区图表 (日级柱状 + 累计折线)
  const overviewOption = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'cross' } },
    legend: { data: ['当日消耗预测', '累计消耗预测'] },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: [
      {
        type: 'category',
        data: ['06-13', '06-14', '06-15', '06-16', '06-17', '06-18'],
        axisPointer: { type: 'shadow' }
      }
    ],
    yAxis: [
      { type: 'value', name: '当日(万)' },
      { type: 'value', name: '累计(万)' }
    ],
    series: [
      {
        name: '当日消耗预测',
        type: 'bar',
        data: [120, 132, 101, 134, 190, 230],
        itemStyle: { color: '#87cefa' }
      },
      {
        name: '累计消耗预测',
        type: 'line',
        yAxisIndex: 1,
        data: [740, 872, 973, 1107, 1297, 1527],
        itemStyle: { color: '#FF6B35' },
        smooth: true
      }
    ]
  }

  // 2. 模型拆解区图表 (SHAP/归因逻辑 - 瀑布图/条形图)
  const shapOption = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: { type: 'value', name: '对预测消耗的影响(万)' },
    yAxis: { 
      type: 'category', 
      data: ['大额券(300-50)核销率', '晚高峰流量', '老客复购频次', '推荐频道转化率', '搜索频道转化率', '定向发券策略'],
      inverse: true
    },
    series: [
      {
        name: '影响值',
        type: 'bar',
        data: [
          { value: 85, itemStyle: { color: '#ef4444' } }, // 正向拉高
          { value: 42, itemStyle: { color: '#ef4444' } },
          { value: 25, itemStyle: { color: '#ef4444' } },
          { value: 15, itemStyle: { color: '#ef4444' } },
          { value: -20, itemStyle: { color: '#22c55e' } }, // 负向拉低
          { value: -55, itemStyle: { color: '#22c55e' } }
        ],
        label: {
          show: true,
          position: 'right',
          formatter: (params: any) => (params.value > 0 ? `+${params.value}` : params.value)
        }
      }
    ]
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 text-primary mb-2">
        <BrainCircuit className="w-6 h-6" />
        <h2 className="font-bold text-xl">消耗预测深度分析</h2>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* 3. 预测可信度区 */}
        <div className="col-span-1 bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-gray-800 flex items-center mb-4">
              <CheckCircle2 className="w-4 h-4 mr-2 text-green-500" />
              模型可信度评估
            </h3>
            <div className="flex items-end mb-6">
              <span className="text-4xl font-bold text-green-600">82</span>
              <span className="text-lg text-gray-500 mb-1 ml-1">%</span>
              <span className="ml-3 text-sm bg-green-50 text-green-700 px-2 py-1 rounded">高置信度</span>
            </div>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center border-b border-gray-50 pb-2">
                <span className="text-gray-500">数据完整度</span>
                <span className="font-medium text-green-600">高</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-50 pb-2">
                <span className="text-gray-500">历史相似活动匹配度</span>
                <span className="font-medium text-green-600">高 (92%)</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-50 pb-2">
                <span className="text-gray-500">当前异常程度</span>
                <span className="font-medium text-yellow-600">中</span>
              </div>
            </div>
          </div>
          
          <div className="mt-4 bg-gray-50 p-3 rounded-lg text-xs space-y-2 text-gray-600">
            <div className="flex justify-between">
              <span>过去 10 次活动平均误差：</span>
              <span className="font-mono">±4.2%</span>
            </div>
            <div className="flex justify-between">
              <span>本次活动滚动误差：</span>
              <span className="font-mono text-orange-600">±5.8% (偏高)</span>
            </div>
          </div>
        </div>

        {/* 1. 预测结果总览区 */}
        <div className="col-span-2 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-800 flex items-center">
              <TrendingUp className="w-4 h-4 mr-2 text-blue-500" />
              预测结果总览
            </h3>
            <div className="flex space-x-2 text-xs">
              <button className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full font-medium">按天</button>
              <button className="px-3 py-1 bg-gray-50 text-gray-600 rounded-full hover:bg-gray-100">按小时</button>
              <button className="px-3 py-1 bg-gray-50 text-gray-600 rounded-full hover:bg-gray-100">按场次</button>
            </div>
          </div>
          <div className="h-[280px]">
            <ReactECharts option={overviewOption} style={{ height: '100%', width: '100%' }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* 2. 模型拆解区 */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-800 flex items-center">
              <Target className="w-4 h-4 mr-2 text-purple-500" />
              模型归因拆解 (SHAP)
            </h3>
            <span className="text-xs text-gray-400 flex items-center">
              <Info className="w-3 h-3 mr-1" />
              哪些因素在驱动变化
            </span>
          </div>
          <div className="text-xs text-gray-500 mb-2">红色代表拉高消耗，绿色代表拉低消耗（单位：万元）</div>
          <div className="h-[300px]">
            <ReactECharts option={shapOption} style={{ height: '100%', width: '100%' }} />
          </div>
        </div>

        {/* 4. 预测依据区 */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col">
          <div 
            className="flex justify-between items-center cursor-pointer mb-2"
            onClick={() => setShowBasis(!showBasis)}
          >
            <h3 className="font-bold text-gray-800 flex items-center">
              <Info className="w-4 h-4 mr-2 text-blue-500" />
              模型预测依据摘要
            </h3>
            {showBasis ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
          </div>
          
          {showBasis && (
            <div className="flex-1 bg-gray-50 rounded-lg p-5 mt-2 border border-gray-100">
              <p className="text-sm text-gray-600 mb-4 font-medium">本次预测结果主要参考了以下维度特征：</p>
              <ul className="space-y-4 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded mr-3 mt-0.5">历史</span>
                  <span><strong>去年双 11 同档位</strong>消费券活动（相似度 92%）的消耗曲线特征。</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded mr-3 mt-0.5">历史</span>
                  <span>最近 3 次平台级满减券活动的<strong>核销节奏与人群渗透率</strong>。</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-0.5 rounded mr-3 mt-0.5">实时</span>
                  <span>当前活动前 6 小时<strong>实时领券率与用券率</strong>（较历史平均偏高 15%）。</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-0.5 rounded mr-3 mt-0.5">结构</span>
                  <span>当前发券池中，<strong>大额券占比偏高</strong>的结构性变化（大额券敏感度上升）。</span>
                </li>
              </ul>
              <div className="mt-6 pt-4 border-t border-gray-200 text-xs text-gray-400 flex justify-between">
                <span>模型版本: LightGBM-v2.4</span>
                <span>最后刷新时间: 10:00:00</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
