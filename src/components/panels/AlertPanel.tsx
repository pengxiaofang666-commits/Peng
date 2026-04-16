import { AlertTriangle, Info, CheckCircle, ShieldAlert } from 'lucide-react'

export default function AlertPanel() {
  const alerts = [
    {
      id: 1,
      level: 'high',
      title: '满300减50券核销异常',
      time: '10:05',
      desc: '推荐渠道核销率超预期 25%，预计导致全天超预算 150 万。',
      reason: '新加入了一批高价值人群包，且大额券对该人群敏感度极高。',
      suggestion: '建议立即对该人群包在推荐渠道的曝光频率进行限制（调至50%）。',
      status: 'pending'
    },
    {
      id: 2,
      level: 'medium',
      title: '晚高峰流量预警',
      time: '09:30',
      desc: '基于昨日趋势，预计今晚 20:00-22:00 将出现流量洪峰，预算存在被击穿风险。',
      reason: '外部投放渠道带来的自然流量叠加。',
      suggestion: '建议在 19:30 前切换为动态门槛策略（满300减50 -> 满350减50）。',
      status: 'pending'
    },
    {
      id: 3,
      level: 'low',
      title: '低效用户消耗占比上升',
      time: '08:15',
      desc: '羊毛党特征人群消耗占比提升至 15%，整体 ROI 下降。',
      reason: '无门槛 5 元券在搜索渠道被集中领取。',
      suggestion: '开启黑名单过滤拦截，并限制搜索渠道的发放。',
      status: 'resolved'
    }
  ]

  const getLevelColor = (level: string) => {
    switch(level) {
      case 'high': return 'bg-red-50 border-red-200 text-red-700'
      case 'medium': return 'bg-orange-50 border-orange-200 text-orange-700'
      case 'low': return 'bg-yellow-50 border-yellow-200 text-yellow-700'
      default: return 'bg-gray-50 border-gray-200 text-gray-700'
    }
  }

  const getLevelBadge = (level: string) => {
    switch(level) {
      case 'high': return <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs font-bold border border-red-200">紧急</span>
      case 'medium': return <span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded text-xs font-bold border border-orange-200">警告</span>
      case 'low': return <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded text-xs font-bold border border-yellow-200">关注</span>
      default: return null
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 text-primary mb-2">
        <ShieldAlert className="w-6 h-6" />
        <h2 className="font-bold text-xl">风险中控台</h2>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500 mb-1">未处理风险</div>
            <div className="text-2xl font-bold text-red-600">2</div>
          </div>
          <AlertTriangle className="w-8 h-8 text-red-100" />
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500 mb-1">已拦截金额</div>
            <div className="text-2xl font-bold text-green-600">45.2万</div>
          </div>
          <CheckCircle className="w-8 h-8 text-green-100" />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h3 className="font-bold text-gray-800">预警列表</h3>
          <div className="flex space-x-2">
            <button className="text-sm text-blue-600 font-medium">全部标记已读</button>
          </div>
        </div>
        
        <div className="divide-y divide-gray-100">
          {alerts.map(alert => (
            <div key={alert.id} className={`p-6 transition-colors ${alert.status === 'resolved' ? 'opacity-60 bg-gray-50' : 'hover:bg-gray-50'}`}>
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-3">
                  {getLevelBadge(alert.level)}
                  <h4 className="font-bold text-gray-800 text-lg">{alert.title}</h4>
                  <span className="text-sm text-gray-400">{alert.time}</span>
                </div>
                {alert.status === 'pending' ? (
                  <button className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                    一键采纳建议
                  </button>
                ) : (
                  <span className="px-3 py-1 bg-gray-200 text-gray-600 rounded text-sm flex items-center">
                    <CheckCircle className="w-4 h-4 mr-1" /> 已处理
                  </span>
                )}
              </div>
              
              <p className="text-gray-700 mb-4">{alert.desc}</p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <div className="flex items-center text-sm font-bold text-gray-700 mb-2">
                    <Info className="w-4 h-4 mr-1.5 text-gray-500" />
                    归因分析
                  </div>
                  <p className="text-sm text-gray-600">{alert.reason}</p>
                </div>
                <div className={`p-4 rounded-lg border ${getLevelColor(alert.level)} bg-opacity-30`}>
                  <div className="flex items-center text-sm font-bold mb-2">
                    <AlertTriangle className="w-4 h-4 mr-1.5" />
                    AI 处置建议
                  </div>
                  <p className="text-sm font-medium">{alert.suggestion}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
