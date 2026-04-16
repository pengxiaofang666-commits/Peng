import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Sparkles, TrendingUp, Layers, Sliders } from 'lucide-react'
import { useStore } from '../store'

interface Message {
  id: string
  role: 'user' | 'ai'
  content: string
}

export default function AIChatSidebar() {
  const { setActiveTab, scene } = useStore()
  
  // Default welcome message depends on the scene
  const defaultMessage = scene === 'pre' 
    ? '您好！我是消费券预算AIBot。当前在【促前预测】场景，您可以让我预测本次活动的预算消耗，或者进行策略模拟。'
    : '您好！我是消费券预算AIBot。当前在【促中监控】场景，目前618大促预算消耗整体平稳，请问有什么可以帮您？'

  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'ai', content: defaultMessage }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Reset messages when scene changes
  useEffect(() => {
    setMessages([{ id: Date.now().toString(), role: 'ai', content: scene === 'pre' 
      ? '已切换至【促前预测】场景。请问需要我为您预测本次大促的总消耗吗？'
      : '已切换至【促中监控】场景。当前活动正在进行中，是否需要我为您诊断当前的消耗健康度？' }])
  }, [scene])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Mocking the dialogue flow based on the PRD for both scenes
  const handleSend = async (text: string = input) => {
    if (!text.trim()) return

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsLoading(true)

    // Simulate AI response delay
    setTimeout(() => {
      let aiReply = ''
      
      if (scene === 'pre') {
        // Pre-campaign flow
        if (text.includes('预测本次大促消费券总预算会花多少') || text.includes('预测预算')) {
          aiReply = '基于历史双11同档位活动数据和本次活动方案，为您生成了促前预算预测。预计总消耗将达到 1068 万，存在一定的超预算风险。'
          setActiveTab('overview')
        } 
        else if (text.includes('为什么预测是这个值') || text.includes('解释预测')) {
          aiReply = '本次预测偏高，主要原因是本次方案中大额券配额占比提升，且预测模型参考了近期渠道转化率升高的趋势。右侧已为您展开贡献因子分析。'
          setActiveTab('prediction')
        } 
        else if (text.includes('再拆到渠道和人群') || text.includes('拆解分析')) {
          aiReply = '好的，已为您将预测结果拆解至渠道和人群维度。您可以看到推荐渠道和高价值老客是主要的消耗来源。'
          setActiveTab('breakdown')
        } 
        else if (text.includes('模拟把满 300 减 50 门槛提高到 350') || text.includes('策略模拟')) {
          aiReply = '已为您开启促前策略模拟沙盘。将门槛调至 350 元后，预计本次活动总预算将下降至 980 万，回到安全水位。'
          setActiveTab('simulation')
        } 
        else if (text.includes('帮我生成促前预算汇报摘要') || text.includes('汇报')) {
          aiReply = '没问题，已为您生成促前预算预测与风险应对预案的汇报摘要，您可以直接复制使用。'
          setActiveTab('report')
        }
        else {
          aiReply = '收到您的需求。右侧数据已为您同步更新。您可以继续追问或者尝试下方的快捷功能。'
        }
      } else {
        // In-campaign flow (existing)
        if (text.includes('帮我看当前消费券预算会不会超') || text.includes('看本次消费券预算会不会超') || text.includes('预算风险')) {
          aiReply = '为您监控当前消费券预算情况。整体来看存在轻度超消耗风险，右侧为您展示实时监控数据和滚动预测曲线。'
          setActiveTab('overview')
        } 
        else if (text.includes('为什么今天预测变高') || text.includes('解释预测')) {
          aiReply = '今天预测变高主要受大额券核销率拉动，产生了明显的消耗偏差。右侧已为您展开偏差归因分析。'
          setActiveTab('prediction')
        } 
        else if (text.includes('再拆到券种和渠道') || text.includes('拆解分析')) {
          aiReply = '好的，已为您按券种和渠道进行偏差多维拆解。您可以在右侧查看哪些渠道的消耗远超预期。'
          setActiveTab('breakdown')
        } 
        else if (text.includes('模拟把门槛调到 350') || text.includes('策略模拟')) {
          aiReply = '已为您开启促中策略模拟沙盘。如果现在将门槛调至 350 元，预计剩余预算消耗将下降 8.2%。您可以在右侧继续调整参数。'
          setActiveTab('simulation')
        } 
        else if (text.includes('帮我生成给老板汇报的话') || text.includes('帮我生成一个汇报文档') || text.includes('汇报')) {
          aiReply = '没问题，已为您生成今日预算消耗监控情况及干预策略的汇报摘要。'
          setActiveTab('report')
        } 
        else {
          aiReply = '收到您的需求。右侧数据已为您同步更新。您可以继续追问或者尝试下方的快捷功能。'
        }
      }

      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'ai', content: aiReply }])
      setIsLoading(false)
    }, 800)
  }

  // Dynamic abilities and questions based on scene
  const coreAbilities = scene === 'pre' ? [
    { id: 'predict', icon: <TrendingUp className="w-4 h-4 text-purple-500" />, label: '预测解释', prompt: '为什么预测是这个值？' },
    { id: 'breakdown', icon: <Layers className="w-4 h-4 text-blue-500" />, label: '结构拆解', prompt: '再拆到渠道和人群' },
    { id: 'simulate', icon: <Sliders className="w-4 h-4 text-orange-500" />, label: '策略模拟', prompt: '模拟把满 300 减 50 门槛提高到 350' }
  ] : [
    { id: 'predict', icon: <TrendingUp className="w-4 h-4 text-purple-500" />, label: '偏差解释', prompt: '为什么今天预测变高？' },
    { id: 'breakdown', icon: <Layers className="w-4 h-4 text-blue-500" />, label: '结构拆解', prompt: '再拆到券种和渠道' },
    { id: 'simulate', icon: <Sliders className="w-4 h-4 text-orange-500" />, label: '策略模拟', prompt: '模拟把门槛调到 350' }
  ]

  const quickQuestions = scene === 'pre' ? [
    '预测本次大促消费券总预算会花多少',
    '历史哪些渠道贡献最大？',
    '帮我生成促前预算汇报摘要'
  ] : [
    '帮我看当前消费券预算会不会超',
    '哪个渠道拉高了预算？',
    '帮我生成一个汇报文档'
  ]

  return (
    <div className="w-[30%] min-w-[320px] max-w-[450px] bg-[#FAFBFC] border-r border-gray-200 flex flex-col h-[calc(100vh-56px)] z-10 relative shadow-sm">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 bg-white">
        <h2 className="font-semibold text-gray-800 flex items-center text-lg">
          <Sparkles className="w-5 h-5 mr-2 text-blue-600" />
          {scene === 'pre' ? '促前预测助手' : '促中监控助手'}
        </h2>
        <div className="text-xs text-gray-500 mt-1.5 flex items-center">
          <span className={`w-2 h-2 rounded-full mr-1.5 ${scene === 'pre' ? 'bg-purple-500' : 'bg-green-500'}`}></span>
          会话: 618大促预算{scene === 'pre' ? '预测沙盘' : '健康度诊断'}
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[90%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${msg.role === 'user' ? 'bg-blue-600 ml-3' : 'bg-gradient-to-br from-blue-100 to-blue-50 mr-3 border border-blue-100'}`}>
                {msg.role === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-blue-600" />}
              </div>
              <div className={`p-3.5 rounded-xl text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-sm shadow-sm' 
                  : 'bg-white border border-gray-100 text-gray-700 rounded-tl-sm shadow-sm'
              }`}>
                {msg.content.split('\n').map((line, i) => (
                  <span key={i}>{line}<br/></span>
                ))}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex max-w-[85%] flex-row">
              <div className="w-8 h-8 rounded-full bg-blue-50 mr-3 flex items-center justify-center border border-blue-100 mt-1">
                <Bot className="w-4 h-4 text-blue-600" />
              </div>
              <div className="p-4 rounded-xl text-sm bg-white border border-gray-100 text-gray-500 rounded-tl-sm shadow-sm flex items-center space-x-1.5">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} className="h-4" />
      </div>

      {/* Input Area & Controls */}
      <div className="p-4 bg-white border-t border-gray-100">
        
        {/* Core Ability Cards */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {coreAbilities.map(ability => (
            <button
              key={ability.id}
              onClick={() => handleSend(ability.prompt)}
              className="flex flex-col items-center justify-center p-2.5 rounded-lg border border-gray-100 bg-gray-50 hover:bg-blue-50 hover:border-blue-200 transition-colors group"
            >
              <div className="bg-white p-1.5 rounded-md shadow-sm mb-1.5 group-hover:scale-110 transition-transform">
                {ability.icon}
              </div>
              <span className="text-xs font-medium text-gray-600 group-hover:text-blue-700">{ability.label}</span>
            </button>
          ))}
        </div>

        {/* Quick Questions */}
        <div className="flex flex-wrap gap-2 mb-3">
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="text-xs px-3 py-1.5 bg-[#F3F4F6] text-gray-600 rounded-full hover:bg-[#E5E7EB] hover:text-gray-900 transition-colors whitespace-nowrap"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Box */}
        <div className="flex items-end space-x-2 bg-gray-50 rounded-xl border border-gray-200 p-1 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="输入您的问题，或点击上方快捷入口..."
            className="flex-1 bg-transparent border-none px-3 py-2 text-sm outline-none resize-none min-h-[40px] max-h-[120px]"
            rows={1}
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isLoading}
            className="p-2 mb-0.5 mr-0.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:bg-gray-300 transition-colors flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="text-[10px] text-gray-400 text-center mt-2">
          左侧控制主流程，右侧动态展示结果
        </div>
      </div>
    </div>
  )
}
