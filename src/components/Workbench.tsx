import { useState, useEffect } from 'react'
import { useStore } from '../store'
import OverviewPanel from './panels/OverviewPanel'
import PredictionPanel from './panels/PredictionPanel'
import SimulationPanel from './panels/SimulationPanel'
import BreakdownPanel from './panels/BreakdownPanel'
import AlertPanel from './panels/AlertPanel'
import { Download, Copy, CheckCircle2 } from 'lucide-react'

export default function Workbench() {
  const { activeTab } = useStore()
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // The Workbench now acts purely as a dynamic result container driven by the left AI Chat.
  // It no longer has manual Tab switches at the top, enforcing the "Left controls, Right displays" principle.

  return (
    <div className="flex-1 bg-[#F5F7FA] flex flex-col h-[calc(100vh-56px)] overflow-hidden relative">
      {/* Content Area - Dynamically switches based on AI dialogue state */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Default State: Overview is always the baseline */}
        {activeTab === 'overview' && (
          <>
            <OverviewPanel />
            {/* Lightweight hints for other capabilities in default state */}
            <div className="grid grid-cols-3 gap-4 mt-8 opacity-60 hover:opacity-100 transition-opacity">
              <div className="bg-white p-4 rounded-xl border border-dashed border-gray-300 text-center cursor-pointer hover:border-purple-300 hover:bg-purple-50">
                <div className="text-purple-500 font-medium text-sm mb-1">想要了解为什么会超预算？</div>
                <div className="text-xs text-gray-400">在左侧询问预测解释</div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-dashed border-gray-300 text-center cursor-pointer hover:border-blue-300 hover:bg-blue-50">
                <div className="text-blue-500 font-medium text-sm mb-1">想知道哪个渠道消耗最快？</div>
                <div className="text-xs text-gray-400">在左侧要求结构拆解</div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-dashed border-gray-300 text-center cursor-pointer hover:border-orange-300 hover:bg-orange-50">
                <div className="text-orange-500 font-medium text-sm mb-1">如果调整门槛会怎样？</div>
                <div className="text-xs text-gray-400">在左侧开启策略模拟</div>
              </div>
            </div>
          </>
        )}

        {/* Prediction State */}
        {activeTab === 'prediction' && (
          <div className="animate-fade-in-up">
            <div className="mb-4 flex items-center text-sm text-gray-500">
              <span className="text-blue-600 cursor-pointer" onClick={() => useStore.getState().setActiveTab('overview')}>预算总览</span>
              <span className="mx-2">/</span>
              <span className="text-gray-800 font-medium">预测解释</span>
            </div>
            <PredictionPanel />
          </div>
        )}

        {/* Breakdown State */}
        {activeTab === 'breakdown' && (
          <div className="animate-fade-in-up">
            <div className="mb-4 flex items-center text-sm text-gray-500">
              <span className="text-blue-600 cursor-pointer" onClick={() => useStore.getState().setActiveTab('overview')}>预算总览</span>
              <span className="mx-2">/</span>
              <span className="text-gray-800 font-medium">结构拆解</span>
            </div>
            <BreakdownPanel />
          </div>
        )}

        {/* Simulation State */}
        {activeTab === 'simulation' && (
          <div className="animate-fade-in-up h-full">
            <div className="mb-4 flex items-center text-sm text-gray-500">
              <span className="text-blue-600 cursor-pointer" onClick={() => useStore.getState().setActiveTab('overview')}>预算总览</span>
              <span className="mx-2">/</span>
              <span className="text-gray-800 font-medium">策略模拟沙盘</span>
            </div>
            <SimulationPanel />
          </div>
        )}

        {/* Report Output State */}
        {activeTab === 'report' && (
          <div className="animate-fade-in-up">
             <div className="mb-4 flex items-center text-sm text-gray-500">
              <span className="text-blue-600 cursor-pointer" onClick={() => useStore.getState().setActiveTab('overview')}>预算总览</span>
              <span className="mx-2">/</span>
              <span className="text-gray-800 font-medium">汇报输出</span>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 max-w-3xl mx-auto">
              <h2 className="text-xl font-bold text-center mb-8 border-b pb-4">618大促消费券预算消耗预警与策略调整建议</h2>
              
              <div className="space-y-6 text-gray-700 leading-relaxed font-serif">
                <section>
                  <h3 className="font-bold text-gray-900 mb-2">一、 当前消耗概况与风险提示</h3>
                  <p>截至今日 10:00，618大促消费券总预算 1000 万，已消耗 620 万（进度 62%）。根据最新 AI 模型预测，若维持当前发券节奏，预计最终消耗将达到 <strong className="text-red-600">1068 万</strong>，存在 <strong className="text-red-600">6.8% 的超预算风险</strong>。</p>
                </section>

                <section>
                  <h3 className="font-bold text-gray-900 mb-2">二、 风险归因分析</h3>
                  <p>今日预测消耗异常走高的主要原因在于：</p>
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><strong>大额券（满300减50）核销率超预期：</strong>目前核销率达 45%，显著高于历史均值。</li>
                    <li><strong>推荐渠道流量转化过热：</strong>推荐渠道贡献了 45% 的消耗，且引入了部分羊毛党特征用户（ROI 仅为 0.8）。</li>
                  </ul>
                </section>

                <section>
                  <h3 className="font-bold text-gray-900 mb-2">三、 策略调整建议</h3>
                  <p>经过沙盘模拟对比，建议立即采取以下干预措施，以确保预算安全且最大化 GMV 产出：</p>
                  <div className="bg-blue-50 p-4 rounded-lg mt-3 border border-blue-100">
                    <p className="font-medium text-blue-900">核心方案：</p>
                    <ol className="list-decimal pl-5 mt-2 text-blue-800 space-y-1">
                      <li>不调整全量门槛，避免引发大量客诉。</li>
                      <li><strong>针对推荐渠道的大额券曝光进行限流（调至原计划的 80%）。</strong></li>
                      <li><strong>针对搜索渠道的低效用户开启黑名单防刷过滤。</strong></li>
                    </ol>
                    <p className="mt-3 text-sm text-blue-700">预期效果：执行该方案后，预计可节省预算约 67 万，将最终消耗控制在安全水位内，同时对整体大盘 GMV 的负面影响极小（&lt;1%）。</p>
                  </div>
                </section>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
