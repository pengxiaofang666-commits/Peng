import { useState } from 'react'
import { PlusCircle, MessageSquare, Database, User, Settings, PanelLeftClose, PanelLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function GlobalSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const navigate = useNavigate()

  const historyChats = [
    { id: 1, title: '618大促预算健康度诊断', date: '今天', active: true },
    { id: 2, title: '五一活动预算结案复盘', date: '昨天', active: false },
    { id: 3, title: '双11促前预测模型调参', date: '上周', active: false },
    { id: 4, title: '日常领券率异常排查', date: '上周', active: false },
  ]

  return (
    <div className={`h-screen bg-[#1E293B] text-white flex flex-col transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'} flex-shrink-0 z-50`}>
      {/* Top Action */}
      <div className="p-4 flex items-center justify-between">
        {!isCollapsed && <span className="font-bold text-lg text-blue-400">消费券预算决策AI助手</span>}
        <button onClick={() => setIsCollapsed(!isCollapsed)} className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white transition-colors">
          {isCollapsed ? <PanelLeft className="w-5 h-5" /> : <PanelLeftClose className="w-5 h-5" />}
        </button>
      </div>

      <div className="px-3 pb-4 border-b border-white/10">
        <button className={`w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors ${isCollapsed ? 'py-3' : 'py-2.5 px-4 space-x-2'}`}>
          <PlusCircle className="w-5 h-5" />
          {!isCollapsed && <span className="font-medium text-sm">新建分析会话</span>}
        </button>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto py-4">
        {!isCollapsed && <div className="px-4 text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">历史会话</div>}
        <div className="space-y-1 px-2">
          {historyChats.map(chat => (
            <button
              key={chat.id}
              className={`w-full flex items-center text-left rounded-lg transition-colors ${isCollapsed ? 'justify-center p-3' : 'px-3 py-2 space-x-3'} ${chat.active ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
              title={isCollapsed ? chat.title : ''}
            >
              <MessageSquare className={`w-4 h-4 flex-shrink-0 ${chat.active ? 'text-blue-400' : ''}`} />
              {!isCollapsed && (
                <div className="flex-1 truncate overflow-hidden">
                  <div className="text-sm truncate">{chat.title}</div>
                  {/* <div className="text-[10px] opacity-60 mt-0.5">{chat.date}</div> */}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="p-2 border-t border-white/10 space-y-1">
        <button 
          onClick={() => navigate('/knowledge')}
          className={`w-full flex items-center rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors ${isCollapsed ? 'justify-center p-3' : 'px-3 py-2.5 space-x-3'}`} 
          title={isCollapsed ? '知识库管理' : ''}
        >
          <Database className="w-5 h-5" />
          {!isCollapsed && <span className="text-sm font-medium">知识库管理</span>}
        </button>
        <button className={`w-full flex items-center rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors ${isCollapsed ? 'justify-center p-3' : 'px-3 py-2.5 space-x-3'}`} title={isCollapsed ? '技能管理' : ''}>
          <Settings className="w-5 h-5" />
          {!isCollapsed && <span className="text-sm font-medium">技能管理(skills)</span>}
        </button>
        <button className={`w-full flex items-center rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors ${isCollapsed ? 'justify-center p-3' : 'px-3 py-2.5 space-x-3'}`} title={isCollapsed ? '账号管理' : ''}>
          <User className="w-5 h-5" />
          {!isCollapsed && <span className="text-sm font-medium">账号管理</span>}
        </button>
      </div>
    </div>
  )
}
