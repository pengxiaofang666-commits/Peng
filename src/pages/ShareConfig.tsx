import { useState } from 'react'
import { Share, Copy, CheckCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function ShareConfig() {
  const navigate = useNavigate()
  const [isGenerating, setIsGenerating] = useState(false)
  const [shareUrl, setShareUrl] = useState('')
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    setIsGenerating(true)
    try {
      const res = await fetch('/api/share/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ activity_id: '618' })
      })
      const data = await res.json()
      setShareUrl(data.share_url)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex-1 p-8 flex justify-center items-start pt-20">
      <div className="bg-white p-8 rounded-xl shadow-md w-[500px]">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <Share className="w-6 h-6 mr-2 text-primary" />
          分享设置
        </h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">有效期</label>
            <select className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-primary">
              <option>7天</option>
              <option>30天</option>
              <option>永久有效</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">访问权限</label>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input type="radio" name="permission" defaultChecked className="text-primary focus:ring-primary" />
                <span>仅查看（无法进行调参模拟）</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="radio" name="permission" className="text-primary focus:ring-primary" />
                <span>允许交互（可使用AI对话和模拟功能）</span>
              </label>
            </div>
          </div>

          {shareUrl ? (
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">分享链接</label>
              <div className="flex items-center space-x-2">
                <input 
                  type="text" 
                  readOnly 
                  value={shareUrl}
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 outline-none"
                />
                <button 
                  onClick={handleCopy}
                  className="p-2 bg-blue-50 text-primary rounded-lg hover:bg-blue-100 transition-colors flex items-center"
                >
                  {copied ? <CheckCircle className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex space-x-4 pt-4">
              <button 
                onClick={() => navigate('/')}
                className="flex-1 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                返回
              </button>
              <button 
                onClick={handleShare}
                disabled={isGenerating}
                className="flex-1 py-2.5 bg-gradient-to-r from-primary to-blue-700 text-white rounded-lg hover:shadow-md disabled:opacity-50 transition-all"
              >
                {isGenerating ? '生成中...' : '生成链接'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
