import { useState } from 'react'
import { Download, CheckCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function ExportReport() {
  const navigate = useNavigate()
  const [format, setFormat] = useState('pdf')
  const [isExporting, setIsExporting] = useState(false)
  const [downloadUrl, setDownloadUrl] = useState('')

  const handleExport = async () => {
    setIsExporting(true)
    try {
      const res = await fetch('/api/report/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ activity_id: '618', format, modules: ['overview', 'prediction'] })
      })
      const data = await res.json()
      setDownloadUrl(data.download_url)
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="flex-1 p-8 flex justify-center items-start pt-20">
      <div className="bg-white p-8 rounded-xl shadow-md w-[500px]">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <Download className="w-6 h-6 mr-2 text-primary" />
          导出分析报告
        </h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">选择导出格式</label>
            <div className="flex space-x-4">
              {['pdf', 'excel', 'ppt'].map(f => (
                <button
                  key={f}
                  onClick={() => setFormat(f)}
                  className={`flex-1 py-3 border rounded-lg uppercase font-medium transition-colors ${
                    format === f 
                      ? 'border-primary bg-blue-50 text-primary' 
                      : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">包含模块</label>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input type="checkbox" defaultChecked className="rounded text-primary focus:ring-primary" />
                <span>总览数据</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" defaultChecked className="rounded text-primary focus:ring-primary" />
                <span>预测分析</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" defaultChecked className="rounded text-primary focus:ring-primary" />
                <span>拆解分析</span>
              </label>
            </div>
          </div>

          {downloadUrl ? (
            <div className="p-4 bg-green-50 text-green-700 rounded-lg flex items-center justify-between">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                报告生成成功！
              </div>
              <a href={downloadUrl} className="text-sm font-medium hover:underline">点击下载</a>
            </div>
          ) : (
            <div className="flex space-x-4 pt-4">
              <button 
                onClick={() => navigate('/')}
                className="flex-1 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button 
                onClick={handleExport}
                disabled={isExporting}
                className="flex-1 py-2.5 bg-primary text-white rounded-lg hover:bg-blue-800 disabled:opacity-50 transition-colors"
              >
                {isExporting ? '生成中...' : '生成报告'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
