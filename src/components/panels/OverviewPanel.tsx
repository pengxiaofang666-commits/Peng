import { useEffect, useState } from 'react'
import ReactECharts from 'echarts-for-react'
import { ArrowUpRight, ArrowDownRight, AlertTriangle, Lightbulb, TrendingUp, TrendingDown, Target, Wallet, BarChart3, PieChart, Activity, FileText, BookOpen, History, Cloud, Target as TargetIcon, Settings, ChevronRight, RefreshCw, ExternalLink } from 'lucide-react'
import { useStore } from '../../store'

export default function OverviewPanel() {
  const { scene } = useStore()

  // 预测方法切换状态
  const [predictionMethod, setPredictionMethod] = useState<'system' | 'topdown' | 'bottomup'>('system')

  // 右侧主Tab切换状态
  const [mainTab, setMainTab] = useState<'result' | 'reference'>('result')

  // 预估参考子模块Tab状态
  const [referenceTab, setReferenceTab] = useState<'history' | 'environment' | 'target' | 'strategy'>('history')

  // 指标切换状态
  const [trendMetric, setTrendMetric] = useState<'settlement' | 'payment' | 'rate'>('settlement')
  const [detailMetric, setDetailMetric] = useState<'settlement' | 'payment' | 'rate'>('settlement')
  
  // 促中监控指标切换状态
  const [inCampaignTrendMetric, setInCampaignTrendMetric] = useState<'settlement' | 'payment' | 'rate'>('settlement')
  const [inCampaignDetailMetric, setInCampaignDetailMetric] = useState<'settlement' | 'payment' | 'rate'>('settlement')
  const [settlementRatePeriod, setSettlementRatePeriod] = useState<'T+1' | 'T+7' | 'T+14' | 'T+30'>('T+1')

  // ========== 促前预测数据 ==========
  // 第一层：预算总览数据
  const budgetOverviewData = {
    targetBudget: 800,        // 目标预算：¥800万
    systemRecommend: 835,     // 系统推荐预算：¥835万
    budgetDiff: 35,           // 预算差额：+¥35万
    riskLevel: '中',          // 超花风险等级
    riskProbability: 68,      // 风险概率：68%
    topDownResult: 820,       // Top-down结果：¥820万
    bottomUpResult: 850,      // Bottom-up结果：¥850万
    systemAdvice: 835         // 系统建议值：¥835万
  }

  // 第二层：AI评估结论
  const aiConclusions = [
    '本次预算整体高于目标预算 4.3%',
    '直播和搜索渠道贡献主要增量',
    '高消费力人群预算占比高于历史水平',
    '中后段预算消耗压力较大'
  ]

  const structureAlerts = [
    { icon: '📺', text: '直播渠道占比提升' },
    { icon: '👥', text: '高消费力用户预算释放更集中' },
    { icon: '📈', text: '峰值日预算压力偏高' }
  ]

  // 第三层：分天趋势数据
  const dailyTrendData = {
    dates: ['6/15', '6/16', '6/17', '6/18', '6/19', '6/20'],
    systemRecommend: [80, 95, 180, 220, 140, 120],   // 系统推荐
    topDown: [85, 100, 170, 210, 135, 120],          // Top-down
    bottomUp: [75, 90, 190, 230, 145, 120]           // Bottom-up
  }

  // 第四层：Bottom-up结构数据
  const channelData = [
    { name: '直播', value: 320, percent: 38 },
    { name: '商城', value: 180, percent: 21 },
    { name: '搜索', value: 150, percent: 18 },
    { name: '频道', value: 120, percent: 14 },
    { name: '私域', value: 65, percent: 8 }
  ]

  const consumerPowerData = [
    { name: '高消费力', value: 380, percent: 45 },
    { name: '中消费力', value: 290, percent: 34 },
    { name: '低消费力', value: 165, percent: 20 }
  ]

  // 热力图数据：渠道 × 消费力
  const heatmapData = [
    [0, 0, 120], [0, 1, 95], [0, 2, 105],   // 直播-低中高
    [1, 0, 45], [1, 1, 65], [1, 2, 70],     // 商城-低中高
    [2, 0, 35], [2, 1, 55], [2, 2, 60],     // 搜索-低中高
    [3, 0, 30], [3, 1, 40], [3, 2, 50],     // 频道-低中高
    [4, 0, 15], [4, 1, 25], [4, 2, 25]      // 私域-低中高
  ]

  // ========== 促中监控数据 ==========
  const inCampaignKpiData = [
    { name: '预测最终消耗', value: '928 万', change: '+6.3%', isUp: true, reason: '大额券核销率高于预期、晚高峰流量提升', color: 'text-red-500' },
    { name: '当前累计消耗', value: '620 万', change: '+2.1%', isUp: true, reason: '开门红流量转化率提升', color: 'text-gray-800' },
    { name: '预计超预算比例', value: '6.8%', change: '+1.2%', isUp: true, reason: '若不干预，预计活动结束时将超标', color: 'text-red-500' },
    { name: '预测增量GMV兑换比', value: '3.2', change: '-0.5%', isUp: false, reason: '低效用户消耗占比略有上升', color: 'text-green-500' },
    { name: '预估支付消耗', value: '1,050 万', change: '+5.8%', isUp: true, reason: '支付端核销节奏加快', color: 'text-blue-600' },
    { name: '预估结算率', value: '88.4%', change: '+0.6%', isUp: true, reason: '高面额券结算转化率提升', color: 'text-indigo-600' }
  ]

  // ========== ECharts配置 ==========
  // 第二层：预算结构饼图
  const structurePieOption = {
    tooltip: { trigger: 'item', formatter: '{b}: {c}万 ({d}%)' },
    legend: { orient: 'vertical', right: '5%', top: 'center', itemWidth: 10, itemHeight: 10, textStyle: { fontSize: 11 } },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['35%', '50%'],
      avoidLabelOverlap: false,
      itemStyle: { borderRadius: 6, borderColor: '#fff', borderWidth: 2 },
      label: { show: false },
      data: [
        { value: 320, name: '直播', itemStyle: { color: '#6366f1' } },
        { value: 180, name: '商城', itemStyle: { color: '#8b5cf6' } },
        { value: 150, name: '搜索', itemStyle: { color: '#a855f7' } },
        { value: 120, name: '频道', itemStyle: { color: '#c084fc' } },
        { value: 65, name: '私域', itemStyle: { color: '#d8b4fe' } }
      ]
    }]
  }

  // 第三层：分天趋势图（三条线对比）
  const dailyTrendOption = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'cross' } },
    legend: { data: ['系统推荐', 'Top-down', 'Bottom-up'], bottom: 0, itemGap: 20 },
    grid: { left: '3%', right: '4%', bottom: '12%', top: '8%', containLabel: true },
    xAxis: { type: 'category', boundaryGap: false, data: dailyTrendData.dates, axisLine: { lineStyle: { color: '#e5e7eb' } }, axisLabel: { color: '#6b7280' } },
    yAxis: { type: 'value', name: '预算消耗(万)', nameTextStyle: { color: '#6b7280' }, axisLine: { show: false }, axisTick: { show: false }, splitLine: { lineStyle: { color: '#f3f4f6' } }, axisLabel: { color: '#6b7280' } },
    series: [
      {
        name: '系统推荐',
        type: 'line',
        data: dailyTrendData.systemRecommend,
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: { width: 3, color: '#1e3a5f' },
        itemStyle: { color: '#1e3a5f', borderWidth: 2, borderColor: '#fff' },
        areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(30, 58, 95, 0.1)' }, { offset: 1, color: 'rgba(30, 58, 95, 0)' }] } }
      },
      {
        name: 'Top-down',
        type: 'line',
        data: dailyTrendData.topDown,
        smooth: true,
        symbol: 'emptyCircle',
        symbolSize: 6,
        lineStyle: { width: 2, color: '#3b82f6', type: 'dashed' },
        itemStyle: { color: '#3b82f6' }
      },
      {
        name: 'Bottom-up',
        type: 'line',
        data: dailyTrendData.bottomUp,
        smooth: true,
        symbol: 'emptyCircle',
        symbolSize: 6,
        lineStyle: { width: 2, color: '#10b981', type: 'dashed' },
        itemStyle: { color: '#10b981' }
      }
    ]
  }

  // 第四层：分渠道预算柱状图
  const channelBarOption = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, formatter: '{b}: {c}万' },
    grid: { left: '3%', right: '8%', bottom: '5%', top: '10%', containLabel: true },
    xAxis: { type: 'category', data: channelData.map(d => d.name), axisLine: { lineStyle: { color: '#e5e7eb' } }, axisLabel: { color: '#6b7280', fontSize: 11 } },
    yAxis: { type: 'value', name: '金额(万)', nameTextStyle: { color: '#6b7280', fontSize: 10 }, axisLine: { show: false }, splitLine: { lineStyle: { color: '#f3f4f6' } }, axisLabel: { color: '#6b7280', fontSize: 10 } },
    series: [{
      type: 'bar',
      data: channelData.map((d, i) => ({
        value: d.value,
        itemStyle: {
          color: ['#6366f1', '#8b5cf6', '#a855f7', '#c084fc', '#d8b4fe'][i],
          borderRadius: [4, 4, 0, 0]
        }
      })),
      barWidth: '50%',
      label: { show: true, position: 'top', formatter: '{c}万\n({@percent}%)', fontSize: 10, color: '#6b7280' }
    }]
  }

  // 第四层：分消费力预算图
  const consumerPowerOption = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { show: false },
    grid: { left: '3%', right: '8%', bottom: '5%', top: '10%', containLabel: true },
    xAxis: { type: 'value', axisLine: { show: false }, splitLine: { lineStyle: { color: '#f3f4f6' } }, axisLabel: { color: '#6b7280', fontSize: 10 } },
    yAxis: { type: 'category', data: consumerPowerData.map(d => d.name), axisLine: { lineStyle: { color: '#e5e7eb' } }, axisLabel: { color: '#6b7280', fontSize: 11 } },
    series: [{
      type: 'bar',
      data: consumerPowerData.map((d, i) => ({
        value: d.value,
        itemStyle: {
          color: ['#f59e0b', '#fbbf24', '#fcd34d'][i],
          borderRadius: [0, 4, 4, 0]
        }
      })),
      barWidth: '60%',
      label: { show: true, position: 'right', formatter: '{c}万 ({d}%)', fontSize: 10, color: '#6b7280' }
    }]
  }

  // 第四层：渠道×消费力热力图
  const heatmapOption = {
    tooltip: { position: 'top', formatter: function(params: any) { return `${['直播','商城','搜索','频道','私域'][params.value[0]]} × ${['低消费力','中消费力','高消费力'][params.value[1]]}<br/>预算: ${params.value[2]}万`; } },
    grid: { left: '15%', right: '5%', bottom: '15%', top: '5%' },
    xAxis: { type: 'category', data: ['直播', '商城', '搜索', '频道', '私域'], splitArea: { show: true }, axisLabel: { fontSize: 10, color: '#6b7280' } },
    yAxis: { type: 'category', data: ['低消费力', '中消费力', '高消费力'], splitArea: { show: true }, axisLabel: { fontSize: 10, color: '#6b7280' } },
    visualMap: { min: 0, max: 130, calculable: false, orient: 'horizontal', left: 'center', bottom: '0%', inRange: { color: ['#fef3c7', '#fbbf24', '#d97706', '#92400e'] }, textStyle: { fontSize: 10 } },
    series: [{
      name: '预算消耗',
      type: 'heatmap',
      data: heatmapData,
      label: { show: true, fontSize: 9, color: '#fff' },
      emphasis: { itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0, 0, 0, 0.5)' } }
    }]
  }

  // 促中监控趋势图
  const inCampaignTrendOption = {
    tooltip: { trigger: 'axis' },
    legend: { data: ['实际累计消耗', '滚动预测消耗', '预算目标节奏线'], bottom: 0 },
    grid: { left: '3%', right: '4%', bottom: '10%', containLabel: true },
    xAxis: { type: 'category', boundaryGap: false, data: ['06-01', '06-02', '06-03', '06-04', '06-05', '06-06', '06-07', '06-08', '06-09', '06-10'] },
    yAxis: { type: 'value', name: '消耗金额(万)' },
    series: [
      { name: '预测带', type: 'line', data: [null, null, null, null, null, 700, 780, 850, 920, 1000], lineStyle: { opacity: 0 }, areaStyle: { color: 'rgba(255, 107, 53, 0.1)' }, symbol: 'none', tooltip: { show: false } },
      { name: '预测带上轨', type: 'line', data: [null, null, null, null, null, 750, 830, 920, 1000, 1080], lineStyle: { opacity: 0 }, areaStyle: { color: 'rgba(255, 107, 53, 0.1)' }, symbol: 'none', tooltip: { show: false } },
      { name: '实际累计消耗', type: 'line', data: [120, 250, 360, 480, 620, null, null, null, null, null], itemStyle: { color: '#1E3A5F' }, lineStyle: { width: 3 } },
      { name: '滚动预测消耗', type: 'line', data: [null, null, null, null, 620, 690, 760, 840, 910, 980], itemStyle: { color: '#FF6B35' }, lineStyle: { type: 'dashed', width: 2 } },
      { name: '预算目标节奏线', type: 'line', data: [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000], itemStyle: { color: '#10B981' }, lineStyle: { type: 'dotted', width: 2 } }
    ]
  }

  // ========== 渲染 ==========
  if (scene === 'pre') {
    return (
      <div className="space-y-6">
        {/* 最上方主Tab切换 */}
        <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-t-xl">
          <button
            onClick={() => setMainTab('result')}
            className={`flex items-center px-6 py-2.5 text-sm font-medium rounded-t-lg transition-all ${
              mainTab === 'result'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <FileText className="w-4 h-4 mr-2" />
            预估结果
          </button>
          <button
            onClick={() => setMainTab('reference')}
            className={`flex items-center px-6 py-2.5 text-sm font-medium rounded-t-lg transition-all ${
              mainTab === 'reference'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <BookOpen className="w-4 h-4 mr-2" />
            预估参考
          </button>
        </div>

        {mainTab === 'result' ? (
          <>
            {/* ========== 第一层：预算总览与风险判断 ========== */}
            <div className="bg-gradient-to-r from-slate-50 to-blue-50 p-6 rounded-xl border border-slate-200">
          {/* 上方：预测结果摘要卡 - 文字结论 */}
          <div className="mb-5 bg-white p-5 rounded-xl shadow-sm border-l-4 border-indigo-500">
            <div className="flex items-center mb-4">
              <Activity className="w-5 h-5 mr-2 text-indigo-500" />
              <h4 className="text-sm font-bold text-slate-700">预测结果摘要</h4>
            </div>
            <div className="space-y-3">
              {/* ①超花风险 */}
              <div className="flex items-start">
                <span className="w-6 h-6 rounded-full bg-red-100 text-red-600 text-xs font-bold flex items-center justify-center mr-3 shrink-0">①</span>
                <div>
                  <span className="text-sm font-semibold text-slate-700">超花风险：</span>
                  <span className="text-sm text-slate-600">根据当前信息，预计本次大促消费券预算会超花<strong className="text-red-600">4.4%</strong>（超花<strong className="text-red-600">35万</strong>）</span>
                </div>
              </div>
              {/* ②超花原因 */}
              <div className="flex items-start">
                <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 text-xs font-bold flex items-center justify-center mr-3 shrink-0">②</span>
                <div>
                  <span className="text-sm font-semibold text-slate-700">超花原因：</span>
                  <span className="text-sm text-slate-600">主要来自<strong className="text-orange-600">满300-50券</strong>在推荐渠道核销超预期</span>
                </div>
              </div>
              {/* ③建议 */}
              <div className="flex items-start">
                <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 text-xs font-bold flex items-center justify-center mr-3 shrink-0">③</span>
                <div>
                  <span className="text-sm font-semibold text-slate-700">建议：</span>
                  <span className="text-sm text-slate-600">优先对<strong className="text-green-600">高面额券推荐流量</strong>做限频，而非直接全量收缩</span>
                </div>
              </div>
            </div>
          </div>

          {/* 下方：5个核心指标卡片 + 切换按钮 */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-600 flex items-center">
                <Target className="w-4 h-4 mr-2" />
                预算总览与风险判断
              </h3>
              {/* 预测方法切换按钮 */}
              <div className="flex items-center bg-white rounded-lg shadow-sm border border-slate-200 p-1">
                <button
                  onClick={() => setPredictionMethod('system')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    predictionMethod === 'system'
                      ? 'bg-indigo-500 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  系统推荐
                </button>
                <button
                  onClick={() => setPredictionMethod('topdown')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    predictionMethod === 'topdown'
                      ? 'bg-blue-500 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Top-down
                </button>
                <button
                  onClick={() => setPredictionMethod('bottomup')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    predictionMethod === 'bottomup'
                      ? 'bg-green-500 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Bottom-up
                </button>
              </div>
            </div>
            <div className="flex justify-between gap-4">
              {/* 目标预算 */}
              <div className="flex-1 bg-white p-4 rounded-lg shadow-sm border border-slate-100">
                <div className="text-xs text-slate-500 mb-1">目标预算</div>
                <div className="text-xl font-bold text-slate-700">¥{budgetOverviewData.targetBudget}万</div>
                <div className="text-xs text-slate-400 mt-1">审批通过额度</div>
              </div>
              {/* 预估结算消耗 */}
              <div className="flex-1 bg-white p-4 rounded-lg shadow-sm border border-slate-100">
                <div className="text-xs text-slate-500 mb-1 flex items-center">
                  <Wallet className="w-3 h-3 mr-1" />
                  预估结算消耗
                </div>
                <div className="text-xl font-bold text-indigo-600">
                  ¥835万
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  结算口径预算
                </div>
              </div>
              {/* 预估支付消耗 */}
              <div className="flex-1 bg-white p-4 rounded-lg shadow-sm border border-slate-100">
                <div className="text-xs text-slate-500 mb-1">预估支付消耗</div>
                <div className="text-xl font-bold text-blue-600">
                  ¥920万
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  支付口径预算
                </div>
              </div>
              {/* 预估结算率 */}
              <div className="flex-1 bg-white p-4 rounded-lg shadow-sm border border-slate-100">
                <div className="text-xs text-slate-500 mb-1">预估结算率</div>
                <div className="text-xl font-bold text-green-600">
                  90.8%
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  结算/支付
                </div>
              </div>
              {/* 预算差额 */}
              <div className="flex-1 bg-white p-4 rounded-lg shadow-sm border border-slate-100">
                <div className="text-xs text-slate-500 mb-1">预算差额</div>
                <div className="text-xl font-bold text-orange-500">
                  +¥35万
                </div>
                <div className="text-xs text-orange-400 mt-1">
                  +4.4%
                </div>
              </div>
              {/* 超花风险等级 */}
              <div className="flex-1 bg-white p-4 rounded-lg shadow-sm border border-slate-100">
                <div className="text-xs text-slate-500 mb-1">超花风险等级</div>
                <div className="inline-flex items-center px-3 py-1 rounded-full text-lg font-bold bg-amber-100 text-amber-700">
                  <AlertTriangle className="w-4 h-4 mr-1" />
                  中
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  需关注
                </div>
              </div>
              {/* 风险概率 */}
              <div className="flex-1 bg-white p-4 rounded-lg shadow-sm border border-slate-100">
                <div className="text-xs text-slate-500 mb-1">风险概率</div>
                <div className="text-xl font-bold text-amber-600">
                  68%
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2">
                  <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '68%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========== 第三层：分天预估趋势 ========== */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center">
              <h3 className="font-bold text-gray-800 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-indigo-500" />
                分天预算预估趋势
              </h3>
              {/* 指标切换按钮 */}
              <div className="flex items-center bg-slate-100 rounded-lg p-1 ml-4">
                <button
                  onClick={() => setTrendMetric('settlement')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                    trendMetric === 'settlement'
                      ? 'bg-indigo-500 text-white'
                      : 'text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  预估结算消耗
                </button>
                <button
                  onClick={() => setTrendMetric('payment')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                    trendMetric === 'payment'
                      ? 'bg-blue-500 text-white'
                      : 'text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  预估支付消耗
                </button>
                <button
                  onClick={() => setTrendMetric('rate')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                    trendMetric === 'rate'
                      ? 'bg-green-500 text-white'
                      : 'text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  预估结算率
                </button>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-xs">
              <span className="flex items-center"><span className="w-3 h-3 rounded-full bg-slate-700 mr-1"></span>系统推荐</span>
              <span className="flex items-center"><span className="w-3 h-3 rounded-full border border-blue-500 mr-1"></span>Top-down</span>
              <span className="flex items-center"><span className="w-3 h-3 rounded-full border border-green-500 mr-1"></span>Bottom-up</span>
            </div>
          </div>
          <div className="h-80">
            <ReactECharts option={dailyTrendOption} style={{ height: '100%', width: '100%' }} />
          </div>
          {/* 图下辅助信息 */}
          <div className="flex justify-center space-x-6 mt-4">
            <div className="px-4 py-2 bg-red-50 rounded-lg border border-red-100">
              <span className="text-xs text-red-600 font-medium">峰值日：6/18</span>
            </div>
            <div className="px-4 py-2 bg-orange-50 rounded-lg border border-orange-100">
              <span className="text-xs text-orange-600 font-medium">差异最大日：6/18</span>
            </div>
            <div className="px-4 py-2 bg-amber-50 rounded-lg border border-amber-100">
              <span className="text-xs text-amber-600 font-medium">预算压力最大日期段：6/17–6/18</span>
            </div>
            <div className="px-4 py-2 bg-blue-50 rounded-lg border border-blue-100">
              <span className="text-xs text-blue-600 font-medium">建议重点关注：活动中后段</span>
            </div>
          </div>
        </div>

        {/* ========== 第四层：明细预估 ========== */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {/* 标题 */}
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center">
              <h3 className="font-bold text-gray-800 flex items-center">
                <BarChart3 className="w-5 h-5 mr-2 text-indigo-500" />
                明细预估
              </h3>
              {/* 指标切换按钮 */}
              <div className="flex items-center bg-slate-100 rounded-lg p-1 ml-4">
                <button
                  onClick={() => setDetailMetric('settlement')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                    detailMetric === 'settlement'
                      ? 'bg-indigo-500 text-white'
                      : 'text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  预估结算消耗
                </button>
                <button
                  onClick={() => setDetailMetric('payment')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                    detailMetric === 'payment'
                      ? 'bg-blue-500 text-white'
                      : 'text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  预估支付消耗
                </button>
                <button
                  onClick={() => setDetailMetric('rate')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                    detailMetric === 'rate'
                      ? 'bg-green-500 text-white'
                      : 'text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  预估结算率
                </button>
              </div>
            </div>
          </div>
          
          {/* 表格 */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              {/* 表头 */}
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 border-b border-gray-200">渠道</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 border-b border-gray-200">消费力分层</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 border-b border-gray-200">领券日期</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">预估预算(万)</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">占比</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/15</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/16</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/17</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/18</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/19</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/20</th>
                </tr>
              </thead>
              {/* 表体 */}
              <tbody className="divide-y divide-gray-100">
                {/* 直播 - 高消费力 */}
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-700 font-medium">直播</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded">高消费力</span></td>
                  <td className="px-4 py-3 text-slate-600">2025-02-24</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-700">180</td>
                  <td className="px-4 py-3 text-right text-slate-500">21.6%</td>
                  <td className="px-4 py-3 text-right text-slate-600">15</td>
                  <td className="px-4 py-3 text-right text-slate-600">18</td>
                  <td className="px-4 py-3 text-right text-slate-600">42</td>
                  <td className="px-4 py-3 text-right font-semibold text-red-600 bg-red-50">55</td>
                  <td className="px-4 py-3 text-right text-slate-600">32</td>
                  <td className="px-4 py-3 text-right text-slate-600">18</td>
                </tr>
                {/* 直播 - 中消费力 */}
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-700 font-medium">直播</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded">中消费力</span></td>
                  <td className="px-4 py-3 text-slate-600">2025-02-25</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-700">95</td>
                  <td className="px-4 py-3 text-right text-slate-500">11.4%</td>
                  <td className="px-4 py-3 text-right text-slate-600">8</td>
                  <td className="px-4 py-3 text-right text-slate-600">10</td>
                  <td className="px-4 py-3 text-right text-slate-600">22</td>
                  <td className="px-4 py-3 text-right font-semibold text-red-600 bg-red-50">28</td>
                  <td className="px-4 py-3 text-right text-slate-600">17</td>
                  <td className="px-4 py-3 text-right text-slate-600">10</td>
                </tr>
                {/* 商城 - 高消费力 */}
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-700 font-medium">商城</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded">高消费力</span></td>
                  <td className="px-4 py-3 text-slate-600">2025-02-26</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-700">85</td>
                  <td className="px-4 py-3 text-right text-slate-500">10.2%</td>
                  <td className="px-4 py-3 text-right text-slate-600">7</td>
                  <td className="px-4 py-3 text-right text-slate-600">9</td>
                  <td className="px-4 py-3 text-right text-slate-600">18</td>
                  <td className="px-4 py-3 text-right text-slate-600">25</td>
                  <td className="px-4 py-3 text-right text-slate-600">15</td>
                  <td className="px-4 py-3 text-right text-slate-600">11</td>
                </tr>
                {/* 商城 - 中消费力 */}
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-700 font-medium">商城</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded">中消费力</span></td>
                  <td className="px-4 py-3 text-slate-600">2025-02-27</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-700">65</td>
                  <td className="px-4 py-3 text-right text-slate-500">7.8%</td>
                  <td className="px-4 py-3 text-right text-slate-600">5</td>
                  <td className="px-4 py-3 text-right text-slate-600">7</td>
                  <td className="px-4 py-3 text-right text-slate-600">14</td>
                  <td className="px-4 py-3 text-right text-slate-600">19</td>
                  <td className="px-4 py-3 text-right text-slate-600">12</td>
                  <td className="px-4 py-3 text-right text-slate-600">8</td>
                </tr>
                {/* 搜索 - 高消费力 */}
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-700 font-medium">搜索</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded">高消费力</span></td>
                  <td className="px-4 py-3 text-slate-600">2025-02-24</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-700">75</td>
                  <td className="px-4 py-3 text-right text-slate-500">9.0%</td>
                  <td className="px-4 py-3 text-right text-slate-600">6</td>
                  <td className="px-4 py-3 text-right text-slate-600">8</td>
                  <td className="px-4 py-3 text-right text-slate-600">17</td>
                  <td className="px-4 py-3 text-right text-slate-600">22</td>
                  <td className="px-4 py-3 text-right text-slate-600">13</td>
                  <td className="px-4 py-3 text-right text-slate-600">9</td>
                </tr>
                {/* 搜索 - 中消费力 */}
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-700 font-medium">搜索</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded">中消费力</span></td>
                  <td className="px-4 py-3 text-slate-600">2025-02-25</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-700">55</td>
                  <td className="px-4 py-3 text-right text-slate-500">6.6%</td>
                  <td className="px-4 py-3 text-right text-slate-600">4</td>
                  <td className="px-4 py-3 text-right text-slate-600">6</td>
                  <td className="px-4 py-3 text-right text-slate-600">13</td>
                  <td className="px-4 py-3 text-right text-slate-600">16</td>
                  <td className="px-4 py-3 text-right text-slate-600">10</td>
                  <td className="px-4 py-3 text-right text-slate-600">6</td>
                </tr>
                {/* 频道 - 中消费力 */}
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-700 font-medium">频道</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded">中消费力</span></td>
                  <td className="px-4 py-3 text-slate-600">2025-02-26</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-700">70</td>
                  <td className="px-4 py-3 text-right text-slate-500">8.4%</td>
                  <td className="px-4 py-3 text-right text-slate-600">6</td>
                  <td className="px-4 py-3 text-right text-slate-600">7</td>
                  <td className="px-4 py-3 text-right text-slate-600">15</td>
                  <td className="px-4 py-3 text-right text-slate-600">20</td>
                  <td className="px-4 py-3 text-right text-slate-600">12</td>
                  <td className="px-4 py-3 text-right text-slate-600">10</td>
                </tr>
                {/* 私域 - 低消费力 */}
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-700 font-medium">私域</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">低消费力</span></td>
                  <td className="px-4 py-3 text-slate-600">2025-02-27</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-700">45</td>
                  <td className="px-4 py-3 text-right text-slate-500">5.4%</td>
                  <td className="px-4 py-3 text-right text-slate-600">4</td>
                  <td className="px-4 py-3 text-right text-slate-600">5</td>
                  <td className="px-4 py-3 text-right text-slate-600">10</td>
                  <td className="px-4 py-3 text-right text-slate-600">12</td>
                  <td className="px-4 py-3 text-right text-slate-600">8</td>
                  <td className="px-4 py-3 text-right text-slate-600">6</td>
                </tr>
              </tbody>
              {/* 合计行 */}
              <tfoot className="bg-slate-50 font-semibold">
                <tr>
                  <td className="px-4 py-3 text-slate-700" colSpan={2}>合计</td>
                  <td className="px-4 py-3 text-right text-slate-700">670</td>
                  <td className="px-4 py-3 text-right text-slate-700">80.2%</td>
                  <td className="px-4 py-3 text-right text-slate-700">55</td>
                  <td className="px-4 py-3 text-right text-slate-700">70</td>
                  <td className="px-4 py-3 text-right text-slate-700">151</td>
                  <td className="px-4 py-3 text-right text-red-600 bg-red-50">197</td>
                  <td className="px-4 py-3 text-right text-slate-700">119</td>
                  <td className="px-4 py-3 text-right text-slate-700">78</td>
                </tr>
              </tfoot>
            </table>
          </div>
          
          {/* AI结论 */}
          <div className="px-6 py-4 bg-gradient-to-r from-slate-50 to-indigo-50 border-t border-slate-200">
            <div className="flex items-start">
              <Lightbulb className="w-5 h-5 text-indigo-500 mr-3 shrink-0 mt-0.5" />
              <div>
                <span className="text-sm font-semibold text-indigo-700">AI 分析：</span>
                <span className="text-sm text-slate-600 ml-2">
                  直播渠道高消费力人群在6/18达到峰值55万，是预算消耗的主要贡献者。建议重点关注该渠道该人群的库存和核销情况。
                </span>
              </div>
            </div>
          </div>
        </div>
          </>
        ) : (
          <div className="space-y-4">
            {/* 子模块Tab切换 */}
            <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-t-xl">
              <button
                onClick={() => setReferenceTab('history')}
                className={`flex items-center px-4 py-2 text-sm font-medium rounded-t-lg transition-all ${
                  referenceTab === 'history'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <History className="w-4 h-4 mr-2" />
                历史参考数据
              </button>
              <button
                onClick={() => setReferenceTab('environment')}
                className={`flex items-center px-4 py-2 text-sm font-medium rounded-t-lg transition-all ${
                  referenceTab === 'environment'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Cloud className="w-4 h-4 mr-2" />
                外部环境信息
              </button>
              <button
                onClick={() => setReferenceTab('target')}
                className={`flex items-center px-4 py-2 text-sm font-medium rounded-t-lg transition-all ${
                  referenceTab === 'target'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <TargetIcon className="w-4 h-4 mr-2" />
                目标与预算信息
              </button>
              <button
                onClick={() => setReferenceTab('strategy')}
                className={`flex items-center px-4 py-2 text-sm font-medium rounded-t-lg transition-all ${
                  referenceTab === 'strategy'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Settings className="w-4 h-4 mr-2" />
                策略信息
              </button>
            </div>

            {/* 模块1: 历史参考数据 */}
            {referenceTab === 'history' && (
              <div className="space-y-4">
                {/* 整体趋势参考 */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                    <div className="flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2 text-blue-500" />
                      <h3 className="font-bold text-gray-800">整体趋势参考（Top-down）</h3>
                      <span className="ml-3 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded">系统已获取</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="flex items-center px-3 py-1.5 text-xs text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <ExternalLink className="w-3 h-3 mr-1" />
                        查看明细
                      </button>
                      <button className="flex items-center px-3 py-1.5 text-xs text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <RefreshCw className="w-3 h-3 mr-1" />
                        更换参考活动
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="text-xs text-slate-500 mb-1">历史参考活动</div>
                        <div className="text-sm font-semibold text-slate-700">2024年双11大促</div>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="text-xs text-slate-500 mb-1">历史参考日期</div>
                        <div className="text-sm font-semibold text-slate-700">2024/11/01 - 2024/11/11</div>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="text-xs text-slate-500 mb-1">相似度</div>
                        <div className="text-sm font-semibold text-green-600">92%</div>
                      </div>
                    </div>
                    {/* 历史分天数据表格 */}
                    <div className="overflow-x-auto border border-gray-200 rounded-lg">
                      <table className="w-full text-sm">
                        <thead className="bg-slate-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 border-b border-gray-200">参考日期</th>
                            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">支付 GMV（万）</th>
                            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">支付消耗（万）</th>
                            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">结算 GMV（万）</th>
                            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">结算消耗（万）</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          <tr className="hover:bg-slate-50">
                            <td className="px-4 py-3 text-slate-700">2024/11/01</td>
                            <td className="px-4 py-3 text-right text-slate-600">1,250</td>
                            <td className="px-4 py-3 text-right text-slate-600">85</td>
                            <td className="px-4 py-3 text-right text-slate-600">1,180</td>
                            <td className="px-4 py-3 text-right text-slate-600">78</td>
                          </tr>
                          <tr className="hover:bg-slate-50">
                            <td className="px-4 py-3 text-slate-700">2024/11/02</td>
                            <td className="px-4 py-3 text-right text-slate-600">1,380</td>
                            <td className="px-4 py-3 text-right text-slate-600">92</td>
                            <td className="px-4 py-3 text-right text-slate-600">1,320</td>
                            <td className="px-4 py-3 text-right text-slate-600">85</td>
                          </tr>
                          <tr className="hover:bg-slate-50">
                            <td className="px-4 py-3 text-slate-700">2024/11/03</td>
                            <td className="px-4 py-3 text-right text-slate-600">1,520</td>
                            <td className="px-4 py-3 text-right text-slate-600">105</td>
                            <td className="px-4 py-3 text-right text-slate-600">1,450</td>
                            <td className="px-4 py-3 text-right text-slate-600">95</td>
                          </tr>
                          <tr className="hover:bg-slate-50">
                            <td className="px-4 py-3 text-slate-700">2024/11/04</td>
                            <td className="px-4 py-3 text-right text-slate-600">1,680</td>
                            <td className="px-4 py-3 text-right text-slate-600">118</td>
                            <td className="px-4 py-3 text-right text-slate-600">1,580</td>
                            <td className="px-4 py-3 text-right text-slate-600">108</td>
                          </tr>
                          <tr className="hover:bg-slate-50">
                            <td className="px-4 py-3 text-slate-700">2024/11/05</td>
                            <td className="px-4 py-3 text-right text-slate-600">1,850</td>
                            <td className="px-4 py-3 text-right font-semibold text-red-600 bg-red-50">135</td>
                            <td className="px-4 py-3 text-right text-slate-600">1,720</td>
                            <td className="px-4 py-3 text-right text-slate-600">122</td>
                          </tr>
                          <tr className="hover:bg-slate-50">
                            <td className="px-4 py-3 text-slate-700">2024/11/06</td>
                            <td className="px-4 py-3 text-right text-slate-600">1,420</td>
                            <td className="px-4 py-3 text-right text-slate-600">98</td>
                            <td className="px-4 py-3 text-right text-slate-600">1,350</td>
                            <td className="px-4 py-3 text-right text-slate-600">90</td>
                          </tr>
                        </tbody>
                        <tfoot className="bg-slate-50 font-semibold">
                          <tr>
                            <td className="px-4 py-3 text-slate-700">合计</td>
                            <td className="px-4 py-3 text-right text-slate-700">9,100</td>
                            <td className="px-4 py-3 text-right text-slate-700">633</td>
                            <td className="px-4 py-3 text-right text-slate-700">8,600</td>
                            <td className="px-4 py-3 text-right text-slate-700">578</td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                    <p className="mt-3 text-xs text-slate-500">
                      <span className="text-blue-600 font-medium">说明：</span>用于整体趋势预测，重点参考历史分天预算消耗节奏
                    </p>
                  </div>
                </div>

                {/* 结构参考 */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                    <div className="flex items-center">
                      <PieChart className="w-5 h-5 mr-2 text-indigo-500" />
                      <h3 className="font-bold text-gray-800">结构参考（Bottom-up）</h3>
                      <span className="ml-3 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded">系统已获取</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="flex items-center px-3 py-1.5 text-xs text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <ExternalLink className="w-3 h-3 mr-1" />
                        查看明细
                      </button>
                      <button className="flex items-center px-3 py-1.5 text-xs text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <RefreshCw className="w-3 h-3 mr-1" />
                        更换参考活动
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="text-xs text-slate-500 mb-1">历史参考活动</div>
                        <div className="text-sm font-semibold text-slate-700">2024年618大促</div>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="text-xs text-slate-500 mb-1">相似度</div>
                        <div className="text-sm font-semibold text-green-600">88%</div>
                      </div>
                    </div>
                    {/* 分天×渠道×消费力等级结构表格 */}
                    <div className="overflow-x-auto border border-gray-200 rounded-lg mb-4">
                      <table className="w-full text-sm">
                        <thead className="bg-slate-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 border-b border-gray-200">渠道</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 border-b border-gray-200">消费力分层</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 border-b border-gray-200">领券日期</th>
                            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">预估预算(万)</th>
                            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">占比</th>
                            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/15</th>
                            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/16</th>
                            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/17</th>
                            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/18</th>
                            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/19</th>
                            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/20</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {/* 直播 - 高消费力 */}
                          <tr className="hover:bg-slate-50">
                            <td className="px-4 py-3 text-slate-700 font-medium">直播</td>
                            <td className="px-4 py-3"><span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded">高消费力</span></td>
                            <td className="px-4 py-3 text-slate-600">2024-06-15</td>
                            <td className="px-4 py-3 text-right font-semibold text-slate-700">165</td>
                            <td className="px-4 py-3 text-right text-slate-500">22.0%</td>
                            <td className="px-4 py-3 text-right text-slate-600">14</td>
                            <td className="px-4 py-3 text-right text-slate-600">17</td>
                            <td className="px-4 py-3 text-right text-slate-600">38</td>
                            <td className="px-4 py-3 text-right font-semibold text-red-600 bg-red-50">52</td>
                            <td className="px-4 py-3 text-right text-slate-600">28</td>
                            <td className="px-4 py-3 text-right text-slate-600">16</td>
                          </tr>
                          {/* 直播 - 中消费力 */}
                          <tr className="hover:bg-slate-50">
                            <td className="px-4 py-3 text-slate-700 font-medium">直播</td>
                            <td className="px-4 py-3"><span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded">中消费力</span></td>
                            <td className="px-4 py-3 text-slate-600">2024-06-16</td>
                            <td className="px-4 py-3 text-right font-semibold text-slate-700">88</td>
                            <td className="px-4 py-3 text-right text-slate-500">11.7%</td>
                            <td className="px-4 py-3 text-right text-slate-600">7</td>
                            <td className="px-4 py-3 text-right text-slate-600">9</td>
                            <td className="px-4 py-3 text-right text-slate-600">20</td>
                            <td className="px-4 py-3 text-right font-semibold text-red-600 bg-red-50">26</td>
                            <td className="px-4 py-3 text-right text-slate-600">15</td>
                            <td className="px-4 py-3 text-right text-slate-600">11</td>
                          </tr>
                          {/* 商城 - 高消费力 */}
                          <tr className="hover:bg-slate-50">
                            <td className="px-4 py-3 text-slate-700 font-medium">商城</td>
                            <td className="px-4 py-3"><span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded">高消费力</span></td>
                            <td className="px-4 py-3 text-slate-600">2024-06-17</td>
                            <td className="px-4 py-3 text-right font-semibold text-slate-700">78</td>
                            <td className="px-4 py-3 text-right text-slate-500">10.4%</td>
                            <td className="px-4 py-3 text-right text-slate-600">6</td>
                            <td className="px-4 py-3 text-right text-slate-600">8</td>
                            <td className="px-4 py-3 text-right text-slate-600">17</td>
                            <td className="px-4 py-3 text-right text-slate-600">23</td>
                            <td className="px-4 py-3 text-right text-slate-600">14</td>
                            <td className="px-4 py-3 text-right text-slate-600">10</td>
                          </tr>
                          {/* 商城 - 中消费力 */}
                          <tr className="hover:bg-slate-50">
                            <td className="px-4 py-3 text-slate-700 font-medium">商城</td>
                            <td className="px-4 py-3"><span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded">中消费力</span></td>
                            <td className="px-4 py-3 text-slate-600">2024-06-18</td>
                            <td className="px-4 py-3 text-right font-semibold text-slate-700">60</td>
                            <td className="px-4 py-3 text-right text-slate-500">8.0%</td>
                            <td className="px-4 py-3 text-right text-slate-600">5</td>
                            <td className="px-4 py-3 text-right text-slate-600">6</td>
                            <td className="px-4 py-3 text-right text-slate-600">13</td>
                            <td className="px-4 py-3 text-right text-slate-600">17</td>
                            <td className="px-4 py-3 text-right text-slate-600">11</td>
                            <td className="px-4 py-3 text-right text-slate-600">8</td>
                          </tr>
                          {/* 搜索 - 高消费力 */}
                          <tr className="hover:bg-slate-50">
                            <td className="px-4 py-3 text-slate-700 font-medium">搜索</td>
                            <td className="px-4 py-3"><span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded">高消费力</span></td>
                            <td className="px-4 py-3 text-slate-600">2024-06-15</td>
                            <td className="px-4 py-3 text-right font-semibold text-slate-700">70</td>
                            <td className="px-4 py-3 text-right text-slate-500">9.3%</td>
                            <td className="px-4 py-3 text-right text-slate-600">6</td>
                            <td className="px-4 py-3 text-right text-slate-600">7</td>
                            <td className="px-4 py-3 text-right text-slate-600">16</td>
                            <td className="px-4 py-3 text-right text-slate-600">20</td>
                            <td className="px-4 py-3 text-right text-slate-600">12</td>
                            <td className="px-4 py-3 text-right text-slate-600">9</td>
                          </tr>
                          {/* 搜索 - 中消费力 */}
                          <tr className="hover:bg-slate-50">
                            <td className="px-4 py-3 text-slate-700 font-medium">搜索</td>
                            <td className="px-4 py-3"><span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded">中消费力</span></td>
                            <td className="px-4 py-3 text-slate-600">2024-06-16</td>
                            <td className="px-4 py-3 text-right font-semibold text-slate-700">52</td>
                            <td className="px-4 py-3 text-right text-slate-500">6.9%</td>
                            <td className="px-4 py-3 text-right text-slate-600">4</td>
                            <td className="px-4 py-3 text-right text-slate-600">5</td>
                            <td className="px-4 py-3 text-right text-slate-600">12</td>
                            <td className="px-4 py-3 text-right text-slate-600">15</td>
                            <td className="px-4 py-3 text-right text-slate-600">9</td>
                            <td className="px-4 py-3 text-right text-slate-600">7</td>
                          </tr>
                          {/* 频道 - 中消费力 */}
                          <tr className="hover:bg-slate-50">
                            <td className="px-4 py-3 text-slate-700 font-medium">频道</td>
                            <td className="px-4 py-3"><span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded">中消费力</span></td>
                            <td className="px-4 py-3 text-slate-600">2024-06-17</td>
                            <td className="px-4 py-3 text-right font-semibold text-slate-700">65</td>
                            <td className="px-4 py-3 text-right text-slate-500">8.7%</td>
                            <td className="px-4 py-3 text-right text-slate-600">5</td>
                            <td className="px-4 py-3 text-right text-slate-600">6</td>
                            <td className="px-4 py-3 text-right text-slate-600">14</td>
                            <td className="px-4 py-3 text-right text-slate-600">18</td>
                            <td className="px-4 py-3 text-right text-slate-600">11</td>
                            <td className="px-4 py-3 text-right text-slate-600">11</td>
                          </tr>
                          {/* 私域 - 低消费力 */}
                          <tr className="hover:bg-slate-50">
                            <td className="px-4 py-3 text-slate-700 font-medium">私域</td>
                            <td className="px-4 py-3"><span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">低消费力</span></td>
                            <td className="px-4 py-3 text-slate-600">2024-06-18</td>
                            <td className="px-4 py-3 text-right font-semibold text-slate-700">42</td>
                            <td className="px-4 py-3 text-right text-slate-500">5.6%</td>
                            <td className="px-4 py-3 text-right text-slate-600">3</td>
                            <td className="px-4 py-3 text-right text-slate-600">4</td>
                            <td className="px-4 py-3 text-right text-slate-600">9</td>
                            <td className="px-4 py-3 text-right text-slate-600">11</td>
                            <td className="px-4 py-3 text-right text-slate-600">8</td>
                            <td className="px-4 py-3 text-right text-slate-600">7</td>
                          </tr>
                        </tbody>
                        <tfoot className="bg-slate-50 font-semibold">
                          <tr>
                            <td className="px-4 py-3 text-slate-700" colSpan={3}>合计</td>
                            <td className="px-4 py-3 text-right text-slate-700">620</td>
                            <td className="px-4 py-3 text-right text-slate-700">82.6%</td>
                            <td className="px-4 py-3 text-right text-slate-700">50</td>
                            <td className="px-4 py-3 text-right text-slate-700">60</td>
                            <td className="px-4 py-3 text-right text-slate-700">139</td>
                            <td className="px-4 py-3 text-right text-red-600 bg-red-50">182</td>
                            <td className="px-4 py-3 text-right text-slate-700">108</td>
                            <td className="px-4 py-3 text-right text-slate-700">79</td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                    <p className="text-xs text-slate-500">
                      <span className="text-indigo-600 font-medium">说明：</span>用于结构化预测，重点参考历史分渠道、分消费力等级预算消耗结构
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 模块2: 外部环境信息 */}
            {referenceTab === 'environment' && (
              <div className="space-y-4">
                {/* 天气/日历 */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center">
                    <Cloud className="w-5 h-5 mr-2 text-sky-500" />
                    <h3 className="font-bold text-gray-800">天气 / 日历</h3>
                    <span className="ml-3 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded">系统已获取</span>
                  </div>
                  <div className="p-6">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-50">
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">日期</th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">类型</th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">天气</th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">温度</th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">备注</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr>
                          <td className="px-4 py-2 text-slate-600">6/15</td>
                          <td className="px-4 py-2"><span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">周末</span></td>
                          <td className="px-4 py-2 text-slate-600">晴</td>
                          <td className="px-4 py-2 text-slate-600">25-32°C</td>
                          <td className="px-4 py-2 text-slate-500">-</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2 text-slate-600">6/16</td>
                          <td className="px-4 py-2"><span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">工作日</span></td>
                          <td className="px-4 py-2 text-slate-600">多云</td>
                          <td className="px-4 py-2 text-slate-600">23-30°C</td>
                          <td className="px-4 py-2 text-slate-500">-</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2 text-slate-600">6/17</td>
                          <td className="px-4 py-2"><span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">工作日</span></td>
                          <td className="px-4 py-2 text-slate-600">阴</td>
                          <td className="px-4 py-2 text-slate-600">22-28°C</td>
                          <td className="px-4 py-2 text-slate-500">预热期开始</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2 text-slate-600 font-semibold">6/18</td>
                          <td className="px-4 py-2"><span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded">大促日</span></td>
                          <td className="px-4 py-2 text-slate-600">晴</td>
                          <td className="px-4 py-2 text-slate-600">24-31°C</td>
                          <td className="px-4 py-2 text-slate-500">618峰值日</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2 text-slate-600">6/19</td>
                          <td className="px-4 py-2"><span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">工作日</span></td>
                          <td className="px-4 py-2 text-slate-600">多云</td>
                          <td className="px-4 py-2 text-slate-600">23-29°C</td>
                          <td className="px-4 py-2 text-slate-500">返场期</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2 text-slate-600">6/20</td>
                          <td className="px-4 py-2"><span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">周末</span></td>
                          <td className="px-4 py-2 text-slate-600">晴</td>
                          <td className="px-4 py-2 text-slate-600">25-33°C</td>
                          <td className="px-4 py-2 text-slate-500">活动尾声</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 竞对活动信息 */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center">
                    <Activity className="w-5 h-5 mr-2 text-orange-500" />
                    <h3 className="font-bold text-gray-800">竞对活动信息</h3>
                    <span className="ml-3 px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded">系统已获取 + 待用户确认</span>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-700 mb-3">竞对发券节奏概览</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                            <span className="text-sm text-slate-600">竞对A</span>
                            <span className="text-xs text-slate-500">6/15-6/20 全程发券</span>
                          </div>
                          <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                            <span className="text-sm text-slate-600">竞对B</span>
                            <span className="text-xs text-slate-500">6/18 集中爆发</span>
                          </div>
                          <div className="flex justify-between items-center p-2 bg-slate-50 rounded border border-dashed border-blue-300">
                            <span className="text-sm text-slate-600">竞对C</span>
                            <span className="text-xs text-blue-600 cursor-pointer">+ 补充信息</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-700 mb-3">竞对补贴力度概览</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                            <span className="text-sm text-slate-600">竞对A</span>
                            <span className="text-xs text-green-600">满300-50 (高)</span>
                          </div>
                          <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                            <span className="text-sm text-slate-600">竞对B</span>
                            <span className="text-xs text-yellow-600">满200-30 (中)</span>
                          </div>
                          <div className="flex justify-between items-center p-2 bg-slate-50 rounded border border-dashed border-blue-300">
                            <span className="text-sm text-slate-600">竞对C</span>
                            <span className="text-xs text-blue-600 cursor-pointer">+ 补充信息</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 模块3: 目标与预算信息 */}
            {referenceTab === 'target' && (
              <div className="space-y-4">
                {/* 分日支付GMV目标 */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                    <div className="flex items-center">
                      <TargetIcon className="w-5 h-5 mr-2 text-green-500" />
                      <h3 className="font-bold text-gray-800">分日支付 GMV 目标</h3>
                      <span className="ml-3 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">需用户输入</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="px-3 py-1.5 text-xs text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">批量导入</button>
                      <button className="px-3 py-1.5 text-xs text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">复制历史方案</button>
                    </div>
                  </div>
                  <div className="p-6">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-50">
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">日期</th>
                          <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600">综合行业(万)</th>
                          <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600">快消(万)</th>
                          <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600">服饰(万)</th>
                          <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600">3C数码(万)</th>
                          <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600">合计(万)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr>
                          <td className="px-4 py-2 text-slate-600">6/15</td>
                          <td className="px-4 py-2 text-right"><input type="text" placeholder="-" className="w-16 text-right border border-gray-200 rounded px-2 py-1 text-xs" /></td>
                          <td className="px-4 py-2 text-right"><input type="text" placeholder="-" className="w-16 text-right border border-gray-200 rounded px-2 py-1 text-xs" /></td>
                          <td className="px-4 py-2 text-right"><input type="text" placeholder="-" className="w-16 text-right border border-gray-200 rounded px-2 py-1 text-xs" /></td>
                          <td className="px-4 py-2 text-right"><input type="text" placeholder="-" className="w-16 text-right border border-gray-200 rounded px-2 py-1 text-xs" /></td>
                          <td className="px-4 py-2 text-right text-slate-400">-</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2 text-slate-600 font-semibold">6/18</td>
                          <td className="px-4 py-2 text-right"><input type="text" placeholder="-" className="w-16 text-right border border-gray-200 rounded px-2 py-1 text-xs" /></td>
                          <td className="px-4 py-2 text-right"><input type="text" placeholder="-" className="w-16 text-right border border-gray-200 rounded px-2 py-1 text-xs" /></td>
                          <td className="px-4 py-2 text-right"><input type="text" placeholder="-" className="w-16 text-right border border-gray-200 rounded px-2 py-1 text-xs" /></td>
                          <td className="px-4 py-2 text-right"><input type="text" placeholder="-" className="w-16 text-right border border-gray-200 rounded px-2 py-1 text-xs" /></td>
                          <td className="px-4 py-2 text-right text-slate-400">-</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 其他预算项量级 */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center">
                    <Wallet className="w-5 h-5 mr-2 text-purple-500" />
                    <h3 className="font-bold text-gray-800">其他预算项量级</h3>
                    <span className="ml-3 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">需用户输入</span>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <div className="text-xs text-slate-500 mb-2">追补预算</div>
                        <input type="text" placeholder="请输入金额(万)" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
                      </div>
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <div className="text-xs text-slate-500 mb-2">领航预算</div>
                        <input type="text" placeholder="请输入金额(万)" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
                      </div>
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <div className="text-xs text-slate-500 mb-2">QCPX/OCPX</div>
                        <input type="text" placeholder="请输入金额(万)" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 风险阈值 */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2 text-red-500" />
                    <h3 className="font-bold text-gray-800">风险阈值</h3>
                    <span className="ml-3 px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded">待用户确认</span>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <div className="text-xs text-slate-500 mb-2">超预算预警阈值</div>
                        <div className="flex items-center">
                          <input type="text" defaultValue="5" className="w-20 border border-gray-200 rounded-lg px-3 py-2 text-sm text-right" />
                          <span className="ml-2 text-sm text-slate-600">%</span>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <div className="text-xs text-slate-500 mb-2">预算偏差容忍度</div>
                        <div className="flex items-center">
                          <input type="text" defaultValue="10" className="w-20 border border-gray-200 rounded-lg px-3 py-2 text-sm text-right" />
                          <span className="ml-2 text-sm text-slate-600">%</span>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <div className="text-xs text-slate-500 mb-2">触顶预警阈值</div>
                        <div className="flex items-center">
                          <input type="text" defaultValue="85" className="w-20 border border-gray-200 rounded-lg px-3 py-2 text-sm text-right" />
                          <span className="ml-2 text-sm text-slate-600">%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 模块4: 策略信息 */}
            {referenceTab === 'strategy' && (
              <div className="space-y-4">
                {/* 发券节奏/波次安排 */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center">
                    <Activity className="w-5 h-5 mr-2 text-cyan-500" />
                    <h3 className="font-bold text-gray-800">发券节奏 / 波次安排</h3>
                    <span className="ml-3 px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded">待用户确认</span>
                  </div>
                  <div className="p-6">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-50">
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">波次名称</th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">开始时间</th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">结束时间</th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">核销周期</th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">备注</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr>
                          <td className="px-4 py-2 text-slate-700">第一波预热</td>
                          <td className="px-4 py-2 text-slate-600">6/15 00:00</td>
                          <td className="px-4 py-2 text-slate-600">6/17 23:59</td>
                          <td className="px-4 py-2 text-slate-600">7天</td>
                          <td className="px-4 py-2 text-slate-500">提前领券</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2 text-slate-700 font-semibold">第二波爆发</td>
                          <td className="px-4 py-2 text-slate-600">6/18 00:00</td>
                          <td className="px-4 py-2 text-slate-600">6/18 23:59</td>
                          <td className="px-4 py-2 text-slate-600">3天</td>
                          <td className="px-4 py-2 text-slate-500">618峰值日</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2 text-slate-700">第三波返场</td>
                          <td className="px-4 py-2 text-slate-600">6/19 00:00</td>
                          <td className="px-4 py-2 text-slate-600">6/20 23:59</td>
                          <td className="px-4 py-2 text-slate-600">5天</td>
                          <td className="px-4 py-2 text-slate-500">尾量清理</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 券策略配置 */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-pink-500" />
                    <h3 className="font-bold text-gray-800">券策略配置</h3>
                    <span className="ml-3 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">需用户输入</span>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-semibold text-slate-700">满减券A</span>
                          <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">主力券</span>
                        </div>
                        <div className="space-y-2 text-xs text-slate-600">
                          <div className="flex justify-between"><span>门槛/面额:</span><span className="font-medium">满300减50</span></div>
                          <div className="flex justify-between"><span>发放张数:</span><span className="font-medium">100万张</span></div>
                          <div className="flex justify-between"><span>适用人群:</span><span className="font-medium">全量用户</span></div>
                          <div className="flex justify-between"><span>有效期:</span><span className="font-medium">领取后7天</span></div>
                        </div>
                      </div>
                      <div className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-semibold text-slate-700">满减券B</span>
                          <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded">高客单</span>
                        </div>
                        <div className="space-y-2 text-xs text-slate-600">
                          <div className="flex justify-between"><span>门槛/面额:</span><span className="font-medium">满500减100</span></div>
                          <div className="flex justify-between"><span>发放张数:</span><span className="font-medium">50万张</span></div>
                          <div className="flex justify-between"><span>适用人群:</span><span className="font-medium">高消费力</span></div>
                          <div className="flex justify-between"><span>有效期:</span><span className="font-medium">领取后7天</span></div>
                        </div>
                      </div>
                      <div className="p-4 border border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:bg-slate-50">
                        <span className="text-sm text-blue-600">+ 添加券策略</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 渠道×人群投放计划 */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2 text-indigo-500" />
                    <h3 className="font-bold text-gray-800">渠道 × 人群投放计划</h3>
                    <span className="ml-3 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">需用户输入</span>
                  </div>
                  <div className="p-6">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-50">
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">渠道</th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">人群</th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">投放方式</th>
                          <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600">预计发券量(万)</th>
                          <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600">预算占比</th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">备注</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr>
                          <td className="px-4 py-2 text-slate-700">直播</td>
                          <td className="px-4 py-2 text-slate-600">高消费力</td>
                          <td className="px-4 py-2"><span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded">直塞</span></td>
                          <td className="px-4 py-2 text-right"><input type="text" placeholder="-" className="w-20 text-right border border-gray-200 rounded px-2 py-1 text-xs" /></td>
                          <td className="px-4 py-2 text-right text-slate-400">-</td>
                          <td className="px-4 py-2 text-slate-500">重点投放</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2 text-slate-700">商城</td>
                          <td className="px-4 py-2 text-slate-600">中消费力</td>
                          <td className="px-4 py-2"><span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">点领</span></td>
                          <td className="px-4 py-2 text-right"><input type="text" placeholder="-" className="w-20 text-right border border-gray-200 rounded px-2 py-1 text-xs" /></td>
                          <td className="px-4 py-2 text-right text-slate-400">-</td>
                          <td className="px-4 py-2 text-slate-500">-</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2 text-slate-700">搜索</td>
                          <td className="px-4 py-2 text-slate-600">全量</td>
                          <td className="px-4 py-2"><span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">点领</span></td>
                          <td className="px-4 py-2 text-right"><input type="text" placeholder="-" className="w-20 text-right border border-gray-200 rounded px-2 py-1 text-xs" /></td>
                          <td className="px-4 py-2 text-right text-slate-400">-</td>
                          <td className="px-4 py-2 text-slate-500">搜索引流</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    )
  }

  // ========== 促中监控场景 ==========
  return (
    <div className="space-y-6">
      {/* 1. 核心 KPI 卡片 */}
      <div className="grid grid-cols-6 gap-4">
        {inCampaignKpiData.map((kpi, idx) => (
          <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-2">
              <span className="text-gray-500 text-sm font-medium">{kpi.name}</span>
              <div className={`flex items-center text-xs font-bold ${kpi.isUp ? 'text-red-500' : (kpi.change === '-' ? 'text-gray-400' : 'text-green-500')}`}>
                {kpi.change !== '-' && (kpi.isUp ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />)}
                {kpi.change}
              </div>
            </div>
            <div className={`text-3xl font-bold mb-4 ${kpi.color}`}>{kpi.value}</div>
            <div className="text-xs text-gray-400 bg-gray-50 p-2 rounded-lg border border-gray-100">
              <span className="font-semibold text-gray-500">原因：</span>{kpi.reason}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* 2. 预算消耗进度条 + 风险带 */}
        <div className="col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="font-bold text-gray-800 mb-6 flex items-center">
            预算消耗进度与风险评估
          </h3>
          <div className="relative pt-8 pb-4">
            {/* 刻度线和标签 */}
            <div className="absolute top-0 w-full flex justify-between text-xs text-gray-500 px-2">
              <span>0</span>
              <span className="absolute left-[62%] -translate-x-1/2 font-bold text-blue-600">620万(当前)</span>
              <span className="absolute left-[85%] -translate-x-1/2">850万</span>
              <span className="absolute left-[100%] -translate-x-1/2 text-red-500 font-bold">1000万(上限)</span>
            </div>
            
            {/* 基础温度条 */}
            <div className="h-6 w-full bg-gray-100 rounded-full flex overflow-hidden relative">
              {/* 绿色安全区 0-85% */}
              <div className="h-full bg-green-100 w-[85%] relative">
                <div className="absolute inset-0 bg-green-400 w-[73%]"></div>
              </div>
              {/* 黄色风险区 85-100% */}
              <div className="h-full bg-yellow-100 w-[15%]"></div>
            </div>

            {/* 预测区间标识 */}
            <div className="absolute top-8 left-[92%] w-[16%] h-6 border-2 border-orange-400 border-dashed rounded-full -translate-x-1/2 bg-orange-100 bg-opacity-50 flex items-center justify-center">
            </div>
            <div className="absolute bottom-[-10px] left-[92%] -translate-x-1/2 text-xs text-orange-600 font-medium">
              预测: 920~1080万
            </div>

            {/* 红线 */}
            <div className="absolute top-6 bottom-2 left-[100%] w-1 bg-red-500 z-10"></div>
          </div>
          
          <div className="flex justify-center space-x-6 mt-6 text-xs text-gray-500">
            <div className="flex items-center"><span className="w-3 h-3 bg-green-400 rounded-sm mr-2"></span>已消耗</div>
            <div className="flex items-center"><span className="w-3 h-3 bg-green-100 rounded-sm mr-2"></span>安全带</div>
            <div className="flex items-center"><span className="w-3 h-3 bg-yellow-100 rounded-sm mr-2"></span>警告带</div>
            <div className="flex items-center"><span className="w-3 h-3 border border-orange-400 border-dashed bg-orange-50 rounded-sm mr-2"></span>预测区间</div>
          </div>
        </div>

        {/* 3. 一句话 AI 结论区 */}
        <div className="col-span-1 bg-gradient-to-br from-[#FFF8F5] to-[#FFEFE8] p-6 rounded-xl shadow-sm border border-orange-200">
          <h3 className="font-bold text-[#D9531E] mb-4 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2" />
            促中实时结论
          </h3>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-start">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-1.5 mr-2 shrink-0"></span>
              <span>当前消费券预算整体处于<strong className="text-red-500">轻度超消耗风险</strong></span>
            </li>
            <li className="flex items-start">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-1.5 mr-2 shrink-0"></span>
              <span>偏差主要来自 <strong>满 300 减 50 券</strong> 在推荐渠道核销率超预期</span>
            </li>
          </ul>
          <div className="mt-5 p-3 bg-white bg-opacity-60 rounded-lg text-sm text-[#D9531E] border border-orange-100 font-medium">
            💡 建议：优先对 <strong>高面额券推荐流量</strong> 做限频，而非直接全量收缩。
          </div>
        </div>
      </div>

      {/* 4. 累计消耗趋势图 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-gray-800">实际vs预测 累计消耗趋势</h3>
            {/* 指标切换按钮组 */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setInCampaignTrendMetric('settlement')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                  inCampaignTrendMetric === 'settlement'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                预估结算消耗
              </button>
              <button
                onClick={() => setInCampaignTrendMetric('payment')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                  inCampaignTrendMetric === 'payment'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                预估支付消耗
              </button>
              <button
                onClick={() => setInCampaignTrendMetric('rate')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                  inCampaignTrendMetric === 'rate'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                预估结算率
              </button>
            </div>
            {/* 结算率时的口径选择 */}
            {inCampaignTrendMetric === 'rate' && (
              <select
                value={settlementRatePeriod}
                onChange={(e) => setSettlementRatePeriod(e.target.value as 'T+1' | 'T+7' | 'T+14' | 'T+30')}
                className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="T+1">T+1</option>
                <option value="T+7">T+7</option>
                <option value="T+14">T+14</option>
                <option value="T+30">T+30</option>
              </select>
            )}
          </div>
          <div className="text-xs text-gray-500">展示 P50/P75/P90 预测带</div>
        </div>
        <div className="h-[350px]">
          <ReactECharts option={inCampaignTrendOption} style={{ height: '100%', width: '100%' }} />
        </div>
      </div>

      {/* 5. 明细预估（与促前预测一致） */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* 标题 */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-gray-800 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-indigo-500" />
              明细预估
            </h3>
            {/* 指标切换按钮组 */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setInCampaignDetailMetric('settlement')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                  inCampaignDetailMetric === 'settlement'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                预估结算消耗
              </button>
              <button
                onClick={() => setInCampaignDetailMetric('payment')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                  inCampaignDetailMetric === 'payment'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                预估支付消耗
              </button>
              <button
                onClick={() => setInCampaignDetailMetric('rate')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                  inCampaignDetailMetric === 'rate'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                预估结算率
              </button>
            </div>
          </div>
        </div>

        {/* 表格 */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            {/* 表头 */}
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 border-b border-gray-200">渠道</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 border-b border-gray-200">消费力分层</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 border-b border-gray-200">领券日期</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">预估预算(万)</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">占比</th>
                {inCampaignDetailMetric === 'rate' ? (
                  <>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">T+1</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">T+7</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">T+14</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">T+30</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">-</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">-</th>
                  </>
                ) : (
                  <>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/15</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/16</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/17</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/18</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/19</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 border-b border-gray-200">6/20</th>
                  </>
                )}
              </tr>
            </thead>
            {/* 表体 */}
            <tbody className="divide-y divide-gray-100">
              {/* 直播 - 高消费力 */}
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-700 font-medium">直播</td>
                <td className="px-4 py-3"><span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded">高消费力</span></td>
                <td className="px-4 py-3 text-slate-600">2025-02-24</td>
                <td className="px-4 py-3 text-right font-semibold text-slate-700">180</td>
                <td className="px-4 py-3 text-right text-slate-500">21.6%</td>
                {inCampaignDetailMetric === 'rate' ? (
                  <>
                    <td className="px-4 py-3 text-right text-slate-600">85.2%</td>
                    <td className="px-4 py-3 text-right text-slate-600">88.5%</td>
                    <td className="px-4 py-3 text-right text-slate-600">90.1%</td>
                    <td className="px-4 py-3 text-right font-semibold text-red-600 bg-red-50">91.8%</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-3 text-right text-slate-600">15</td>
                    <td className="px-4 py-3 text-right text-slate-600">18</td>
                    <td className="px-4 py-3 text-right text-slate-600">42</td>
                    <td className="px-4 py-3 text-right font-semibold text-red-600 bg-red-50">55</td>
                    <td className="px-4 py-3 text-right text-slate-600">32</td>
                    <td className="px-4 py-3 text-right text-slate-600">18</td>
                  </>
                )}
              </tr>
              {/* 直播 - 中消费力 */}
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-700 font-medium">直播</td>
                <td className="px-4 py-3"><span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded">中消费力</span></td>
                <td className="px-4 py-3 text-slate-600">2025-02-25</td>
                <td className="px-4 py-3 text-right font-semibold text-slate-700">95</td>
                <td className="px-4 py-3 text-right text-slate-500">11.4%</td>
                {inCampaignDetailMetric === 'rate' ? (
                  <>
                    <td className="px-4 py-3 text-right text-slate-600">82.1%</td>
                    <td className="px-4 py-3 text-right text-slate-600">86.3%</td>
                    <td className="px-4 py-3 text-right text-slate-600">88.7%</td>
                    <td className="px-4 py-3 text-right font-semibold text-red-600 bg-red-50">90.2%</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-3 text-right text-slate-600">8</td>
                    <td className="px-4 py-3 text-right text-slate-600">10</td>
                    <td className="px-4 py-3 text-right text-slate-600">22</td>
                    <td className="px-4 py-3 text-right font-semibold text-red-600 bg-red-50">28</td>
                    <td className="px-4 py-3 text-right text-slate-600">17</td>
                    <td className="px-4 py-3 text-right text-slate-600">10</td>
                  </>
                )}
              </tr>
              {/* 商城 - 高消费力 */}
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-700 font-medium">商城</td>
                <td className="px-4 py-3"><span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded">高消费力</span></td>
                <td className="px-4 py-3 text-slate-600">2025-02-26</td>
                <td className="px-4 py-3 text-right font-semibold text-slate-700">85</td>
                <td className="px-4 py-3 text-right text-slate-500">10.2%</td>
                {inCampaignDetailMetric === 'rate' ? (
                  <>
                    <td className="px-4 py-3 text-right text-slate-600">88.5%</td>
                    <td className="px-4 py-3 text-right text-slate-600">89.2%</td>
                    <td className="px-4 py-3 text-right text-slate-600">90.5%</td>
                    <td className="px-4 py-3 text-right text-slate-600">91.0%</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-3 text-right text-slate-600">7</td>
                    <td className="px-4 py-3 text-right text-slate-600">9</td>
                    <td className="px-4 py-3 text-right text-slate-600">18</td>
                    <td className="px-4 py-3 text-right text-slate-600">25</td>
                    <td className="px-4 py-3 text-right text-slate-600">15</td>
                    <td className="px-4 py-3 text-right text-slate-600">11</td>
                  </>
                )}
              </tr>
              {/* 商城 - 中消费力 */}
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-700 font-medium">商城</td>
                <td className="px-4 py-3"><span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded">中消费力</span></td>
                <td className="px-4 py-3 text-slate-600">2025-02-27</td>
                <td className="px-4 py-3 text-right font-semibold text-slate-700">65</td>
                <td className="px-4 py-3 text-right text-slate-500">7.8%</td>
                {inCampaignDetailMetric === 'rate' ? (
                  <>
                    <td className="px-4 py-3 text-right text-slate-600">86.2%</td>
                    <td className="px-4 py-3 text-right text-slate-600">88.0%</td>
                    <td className="px-4 py-3 text-right text-slate-600">89.5%</td>
                    <td className="px-4 py-3 text-right text-slate-600">90.2%</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-3 text-right text-slate-600">5</td>
                    <td className="px-4 py-3 text-right text-slate-600">7</td>
                    <td className="px-4 py-3 text-right text-slate-600">14</td>
                    <td className="px-4 py-3 text-right text-slate-600">19</td>
                    <td className="px-4 py-3 text-right text-slate-600">12</td>
                    <td className="px-4 py-3 text-right text-slate-600">8</td>
                  </>
                )}
              </tr>
              {/* 搜索 - 高消费力 */}
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-700 font-medium">搜索</td>
                <td className="px-4 py-3"><span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded">高消费力</span></td>
                <td className="px-4 py-3 text-slate-600">2025-02-24</td>
                <td className="px-4 py-3 text-right font-semibold text-slate-700">75</td>
                <td className="px-4 py-3 text-right text-slate-500">9.0%</td>
                {inCampaignDetailMetric === 'rate' ? (
                  <>
                    <td className="px-4 py-3 text-right text-slate-600">87.5%</td>
                    <td className="px-4 py-3 text-right text-slate-600">89.0%</td>
                    <td className="px-4 py-3 text-right text-slate-600">90.5%</td>
                    <td className="px-4 py-3 text-right text-slate-600">91.2%</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-3 text-right text-slate-600">6</td>
                    <td className="px-4 py-3 text-right text-slate-600">8</td>
                    <td className="px-4 py-3 text-right text-slate-600">17</td>
                    <td className="px-4 py-3 text-right text-slate-600">22</td>
                    <td className="px-4 py-3 text-right text-slate-600">13</td>
                    <td className="px-4 py-3 text-right text-slate-600">9</td>
                  </>
                )}
              </tr>
              {/* 搜索 - 中消费力 */}
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-700 font-medium">搜索</td>
                <td className="px-4 py-3"><span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded">中消费力</span></td>
                <td className="px-4 py-3 text-slate-600">2025-02-25</td>
                <td className="px-4 py-3 text-right font-semibold text-slate-700">55</td>
                <td className="px-4 py-3 text-right text-slate-500">6.6%</td>
                {inCampaignDetailMetric === 'rate' ? (
                  <>
                    <td className="px-4 py-3 text-right text-slate-600">84.8%</td>
                    <td className="px-4 py-3 text-right text-slate-600">87.2%</td>
                    <td className="px-4 py-3 text-right text-slate-600">89.0%</td>
                    <td className="px-4 py-3 text-right text-slate-600">90.1%</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-3 text-right text-slate-600">4</td>
                    <td className="px-4 py-3 text-right text-slate-600">6</td>
                    <td className="px-4 py-3 text-right text-slate-600">13</td>
                    <td className="px-4 py-3 text-right text-slate-600">16</td>
                    <td className="px-4 py-3 text-right text-slate-600">10</td>
                    <td className="px-4 py-3 text-right text-slate-600">6</td>
                  </>
                )}
              </tr>
              {/* 频道 - 中消费力 */}
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-700 font-medium">频道</td>
                <td className="px-4 py-3"><span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded">中消费力</span></td>
                <td className="px-4 py-3 text-slate-600">2025-02-26</td>
                <td className="px-4 py-3 text-right font-semibold text-slate-700">70</td>
                <td className="px-4 py-3 text-right text-slate-500">8.4%</td>
                {inCampaignDetailMetric === 'rate' ? (
                  <>
                    <td className="px-4 py-3 text-right text-slate-600">83.5%</td>
                    <td className="px-4 py-3 text-right text-slate-600">86.8%</td>
                    <td className="px-4 py-3 text-right text-slate-600">88.5%</td>
                    <td className="px-4 py-3 text-right text-slate-600">89.8%</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-3 text-right text-slate-600">6</td>
                    <td className="px-4 py-3 text-right text-slate-600">7</td>
                    <td className="px-4 py-3 text-right text-slate-600">15</td>
                    <td className="px-4 py-3 text-right text-slate-600">20</td>
                    <td className="px-4 py-3 text-right text-slate-600">12</td>
                    <td className="px-4 py-3 text-right text-slate-600">10</td>
                  </>
                )}
              </tr>
              {/* 私域 - 低消费力 */}
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-700 font-medium">私域</td>
                <td className="px-4 py-3"><span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">低消费力</span></td>
                <td className="px-4 py-3 text-slate-600">2025-02-27</td>
                <td className="px-4 py-3 text-right font-semibold text-slate-700">45</td>
                <td className="px-4 py-3 text-right text-slate-500">5.4%</td>
                {inCampaignDetailMetric === 'rate' ? (
                  <>
                    <td className="px-4 py-3 text-right text-slate-600">80.2%</td>
                    <td className="px-4 py-3 text-right text-slate-600">84.5%</td>
                    <td className="px-4 py-3 text-right text-slate-600">87.0%</td>
                    <td className="px-4 py-3 text-right text-slate-600">88.5%</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-3 text-right text-slate-600">4</td>
                    <td className="px-4 py-3 text-right text-slate-600">5</td>
                    <td className="px-4 py-3 text-right text-slate-600">10</td>
                    <td className="px-4 py-3 text-right text-slate-600">12</td>
                    <td className="px-4 py-3 text-right text-slate-600">8</td>
                    <td className="px-4 py-3 text-right text-slate-600">6</td>
                  </>
                )}
              </tr>
            </tbody>
            {/* 合计行 */}
            <tfoot className="bg-slate-50 font-semibold">
              <tr>
                <td className="px-4 py-3 text-slate-700" colSpan={3}>合计</td>
                <td className="px-4 py-3 text-right text-slate-700">670</td>
                <td className="px-4 py-3 text-right text-slate-700">80.2%</td>
                {inCampaignDetailMetric === 'rate' ? (
                  <>
                    <td className="px-4 py-3 text-right text-slate-700">85.0%</td>
                    <td className="px-4 py-3 text-right text-slate-700">87.5%</td>
                    <td className="px-4 py-3 text-right text-slate-700">89.2%</td>
                    <td className="px-4 py-3 text-right text-slate-700">90.3%</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                    <td className="px-4 py-3 text-right text-slate-400">-</td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-3 text-right text-slate-700">55</td>
                    <td className="px-4 py-3 text-right text-slate-700">70</td>
                    <td className="px-4 py-3 text-right text-slate-700">151</td>
                    <td className="px-4 py-3 text-right text-red-600 bg-red-50">197</td>
                    <td className="px-4 py-3 text-right text-slate-700">119</td>
                    <td className="px-4 py-3 text-right text-slate-700">78</td>
                  </>
                )}
              </tr>
            </tfoot>
          </table>
        </div>

        {/* AI结论 */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-50 to-indigo-50 border-t border-slate-200">
          <div className="flex items-start">
            <Lightbulb className="w-5 h-5 text-indigo-500 mr-3 shrink-0 mt-0.5" />
            <div>
              <span className="text-sm font-semibold text-indigo-700">AI 分析：</span>
              <span className="text-sm text-slate-600 ml-2">
                直播渠道高消费力人群在6/18达到峰值55万，是预算消耗的主要贡献者。建议重点关注该渠道该人群的库存和核销情况。
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
