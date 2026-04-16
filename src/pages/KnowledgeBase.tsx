import { useState } from 'react'
import { 
  ArrowLeft, 
  Database, 
  Settings, 
  Plus, 
  Search, 
  RefreshCw, 
  ExternalLink,
  CheckCircle,
  XCircle,
  Loader2,
  BookOpen,
  BarChart3,
  FileText,
  Clock,
  AlertTriangle,
  ChevronDown,
  Edit3,
  Trash2
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface Document {
  id: number
  name: string
  category: string
  businessScope: string
  permission: string
  syncStatus: 'success' | 'syncing' | 'failed'
  syncTime: string
  maintainer: string
  failReason?: string
}

export default function KnowledgeBase() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'unstructured' | 'structured'>('unstructured')
  const [searchQuery, setSearchQuery] = useState('')

  // 适配大促的文档数据
  const documents: Document[] = [
    {
      id: 1,
      name: '消费券策略调整记录',
      category: '策略调优',
      businessScope: '消费券业务',
      permission: '全员可见',
      syncStatus: 'success',
      syncTime: '2026-04-14 09:00',
      maintainer: '张明'
    },
    {
      id: 2,
      name: '消费券预算管理',
      category: '预算管理',
      businessScope: '全业务',
      permission: '仅对应业务可见',
      syncStatus: 'syncing',
      syncTime: '2026-04-14 08:30',
      maintainer: '李强'
    },
    {
      id: 3,
      name: '消费券预算超花案例复盘',
      category: '预算复盘',
      businessScope: '全业务',
      permission: '全员可见',
      syncStatus: 'failed',
      syncTime: '2026-04-13 18:00',
      maintainer: '王芳',
      failReason: '飞书权限不足'
    }
  ]

  const stats = {
    feishuDocs: 12,
    structuredEntries: 48,
    coverage: 78,
    syncSuccessRate: 95
  }

  const handleSync = (docId: number) => {
    console.log('同步文档:', docId)
  }

  const handleEdit = (docId: number) => {
    console.log('编辑配置:', docId)
  }

  const handleUnbind = (docId: number) => {
    console.log('取消绑定:', docId)
  }

  return (
    <div className="flex-1 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button 
              onClick={() => navigate('/')}
              className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex items-center">
              <Database className="w-6 h-6 text-purple-600 mr-3" />
              <div>
                <h1 className="text-xl font-bold text-gray-800">我的知识库</h1>
                <p className="text-xs text-gray-500">飞书原生联动，零上传知识库管理</p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
              <Plus className="w-4 h-4 mr-2" />
              绑定飞书文档
            </button>
            <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Settings className="w-4 h-4 mr-2" />
              结构化规则配置
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center text-gray-500 text-sm mb-1">
                  <BookOpen className="w-4 h-4 mr-2" />
                  已绑定飞书文档数
                </div>
                <div className="text-3xl font-bold text-gray-800">{stats.feishuDocs}</div>
              </div>
            </div>
            <div className="mt-3 text-xs text-blue-600 cursor-pointer hover:underline">
              点击跳转非结构化知识库
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center text-gray-500 text-sm mb-1">
                  <FileText className="w-4 h-4 mr-2" />
                  结构化知识条目数
                </div>
                <div className="text-3xl font-bold text-gray-800">{stats.structuredEntries}</div>
              </div>
            </div>
            <div className="mt-3 text-xs text-blue-600 cursor-pointer hover:underline">
              点击跳转结构化知识库
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center text-gray-500 text-sm mb-1">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  知识覆盖率
                </div>
                <div className="text-3xl font-bold text-gray-800">{stats.coverage}%</div>
              </div>
            </div>
            <div className="mt-3 text-xs text-gray-500">
              AI回答能命中知识库的比例
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center text-gray-500 text-sm mb-1">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  同步成功率
                </div>
                <div className="text-3xl font-bold text-gray-800">{stats.syncSuccessRate}%</div>
              </div>
            </div>
            <div className="mt-3 text-xs text-gray-500">
              近24小时飞书文档同步成功率
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center space-x-1 bg-white p-1 rounded-t-xl border border-gray-200 border-b-0 w-fit">
          <button
            onClick={() => setActiveTab('unstructured')}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-t-lg transition-all ${
              activeTab === 'unstructured'
                ? 'bg-purple-600 text-white'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            非结构化知识库
          </button>
          <button
            onClick={() => setActiveTab('structured')}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-t-lg transition-all ${
              activeTab === 'structured'
                ? 'bg-purple-600 text-white'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            结构化知识库
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-b-xl rounded-tr-xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600">文档名称</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600">知识分类</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600">所属业务范围</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600">权限范围</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600">同步状态</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600">最近同步时间</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600">维护人</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {documents.map((doc) => (
                <tr key={doc.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center">
                      <span className="text-blue-600 hover:underline cursor-pointer">{doc.name}</span>
                      <ExternalLink className="w-3 h-3 ml-1 text-gray-400" />
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-700">{doc.category}</td>
                  <td className="px-4 py-3 text-gray-700">{doc.businessScope}</td>
                  <td className="px-4 py-3 text-gray-700">{doc.permission}</td>
                  <td className="px-4 py-3">
                    {doc.syncStatus === 'success' && (
                      <div className="flex items-center text-green-600">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        <span>同步成功</span>
                      </div>
                    )}
                    {doc.syncStatus === 'syncing' && (
                      <div className="flex items-center text-blue-600">
                        <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                        <span>同步中</span>
                      </div>
                    )}
                    {doc.syncStatus === 'failed' && (
                      <div className="flex items-center text-red-600">
                        <XCircle className="w-4 h-4 mr-1" />
                        <span>同步失败</span>
                        {doc.failReason && (
                          <span className="ml-1 text-xs text-gray-500">({doc.failReason})</span>
                        )}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{doc.syncTime}</td>
                  <td className="px-4 py-3 text-gray-700">{doc.maintainer}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => handleSync(doc.id)}
                        className="text-xs text-blue-600 hover:text-blue-700 hover:underline"
                      >
                        手动同步
                      </button>
                      <button 
                        onClick={() => handleEdit(doc.id)}
                        className="text-xs text-blue-600 hover:text-blue-700 hover:underline"
                      >
                        编辑配置
                      </button>
                      <button 
                        onClick={() => handleUnbind(doc.id)}
                        className="text-xs text-red-600 hover:text-red-700 hover:underline"
                      >
                        取消绑定
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-2 gap-6 mt-6">
          {/* Knowledge Search Test */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center mb-4">
              <Search className="w-5 h-5 text-purple-600 mr-2" />
              <h3 className="font-bold text-gray-800">知识检索测试</h3>
            </div>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="输入关键词测试知识检索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <button className="w-full py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
              开始检索测试
            </button>
            <p className="mt-3 text-xs text-gray-500">
              测试当前知识库返回的结果是否正确，支持标注「正确/错误/需补充」
            </p>
          </div>

          {/* Sync Settings */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center mb-4">
              <Clock className="w-5 h-5 text-orange-500 mr-2" />
              <h3 className="font-bold text-gray-800">同步设置</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">全局同步频率</label>
                <div className="relative">
                  <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                    <option>每小时</option>
                    <option>每3小时</option>
                    <option>每6小时</option>
                    <option>每天</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">同步失败告警次数</label>
                <div className="flex items-center">
                  <AlertTriangle className="w-4 h-4 text-orange-500 mr-2" />
                  <span className="text-2xl font-bold text-gray-800">3</span>
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  失败N次自动给维护人发飞书消息提醒
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}