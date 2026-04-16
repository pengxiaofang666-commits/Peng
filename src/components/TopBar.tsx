import { useNavigate } from 'react-router-dom'
import { Share, Download, Bot } from 'lucide-react'
import { useStore } from '../store'

export default function TopBar() {
  const navigate = useNavigate()
  const { scene, setScene } = useStore()

  return (
    <div className="h-14 bg-white shadow-sm flex items-center justify-between px-4 absolute top-0 left-0 right-0 z-40">
      <div className="flex items-center space-x-2 text-primary font-bold text-lg cursor-pointer" onClick={() => navigate('/')}>
        <Bot className="w-6 h-6" />
        <span>消费券预算AIBot</span>
      </div>

      <div className="flex items-center space-x-6 text-sm">
        {/* Activity Selector */}
        <div className="flex items-center space-x-1">
          <span className="text-gray-500">活动：</span>
          <select className="bg-gray-50 border border-gray-200 rounded px-2 py-1 outline-none">
            <option>618大促</option>
            <option>双11大促</option>
          </select>
        </div>

        <div className="w-px h-6 bg-gray-200"></div>

        {/* Scene Switcher */}
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button 
            onClick={() => setScene('pre')}
            className={`px-4 py-1 rounded-md text-sm font-medium transition-colors ${scene === 'pre' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            促前预测
          </button>
          <button 
            onClick={() => setScene('in')}
            className={`px-4 py-1 rounded-md text-sm font-medium transition-colors ${scene === 'in' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            促中监控
          </button>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <button 
          onClick={() => navigate('/export')}
          className="flex items-center space-x-1 px-3 py-1.5 border border-primary text-primary rounded-lg hover:bg-blue-50 transition-colors text-sm"
        >
          <Download className="w-4 h-4" />
          <span>导出</span>
        </button>
        <button 
          onClick={() => navigate('/share')}
          className="flex items-center space-x-1 px-3 py-1.5 bg-gradient-to-r from-primary to-blue-700 text-white rounded-lg hover:shadow-md transition-all text-sm"
        >
          <Share className="w-4 h-4" />
          <span>分享</span>
        </button>
      </div>
    </div>
  )
}
