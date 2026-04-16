import { useState } from 'react'
import ReactECharts from 'echarts-for-react'
import { BarChart2, Layers } from 'lucide-react'

export default function BreakdownPanel() {
  const [activeDimension, setActiveDimension] = useState('coupon')

  const dimensions = [
    { id: 'coupon', label: '按券种' },
    { id: 'channel', label: '按渠道' },
    { id: 'user', label: '按人群' },
    { id: 'time', label: '按时间' }
  ]

  const getOption = () => {
    switch (activeDimension) {
      case 'coupon':
        return {
          tooltip: { trigger: 'axis', axisPointer: { type: 'cross' } },
          legend: { data: ['领券率', '核销率', '单张核销金额'] },
          xAxis: [{ type: 'category', data: ['满300减50', '满100减10', '无门槛5元', '新人专享20元'] }],
          yAxis: [
            { type: 'value', name: '比率(%)', max: 100 },
            { type: 'value', name: '金额(元)', splitLine: { show: false } }
          ],
          series: [
            { name: '领券率', type: 'bar', data: [85, 65, 95, 70], itemStyle: { color: '#87cefa' } },
            { name: '核销率', type: 'bar', data: [45, 15, 80, 50], itemStyle: { color: '#ff7f50' } },
            { name: '单张核销金额', type: 'line', yAxisIndex: 1, data: [50, 10, 5, 20], itemStyle: { color: '#1E3A5F' }, smooth: true }
          ]
        }
      case 'channel':
        return {
          tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
          legend: { data: ['会场', '推荐', '搜索', '直播', '商详', '购物车', '结算页'] },
          xAxis: { type: 'category', data: ['06-13', '06-14', '06-15', '06-16', '06-17'] },
          yAxis: { type: 'value', name: '消耗金额(万)' },
          series: [
            { name: '会场', type: 'bar', stack: 'total', data: [120, 132, 101, 134, 90] },
            { name: '推荐', type: 'bar', stack: 'total', data: [220, 182, 191, 234, 290] },
            { name: '搜索', type: 'bar', stack: 'total', data: [150, 232, 201, 154, 190] },
            { name: '直播', type: 'bar', stack: 'total', data: [98, 77, 101, 99, 40] },
            { name: '商详', type: 'bar', stack: 'total', data: [80, 90, 80, 70, 60] },
            { name: '购物车', type: 'bar', stack: 'total', data: [40, 50, 60, 70, 80] },
            { name: '结算页', type: 'bar', stack: 'total', data: [20, 30, 40, 50, 60] }
          ]
        }
      case 'user':
        return {
          tooltip: { trigger: 'item' },
          legend: { orient: 'vertical', left: 'left' },
          series: [
            {
              name: '人群消耗占比',
              type: 'pie',
              radius: '50%',
              data: [
                { value: 1048, name: '高价值老客 (ROI: 5.2)' },
                { value: 735, name: '普通老客 (ROI: 2.8)' },
                { value: 580, name: '新客 (ROI: 1.5)' },
                { value: 484, name: '羊毛党/低效用户 (ROI: 0.8)' }
              ],
              emphasis: {
                itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0, 0, 0, 0.5)' }
              }
            }
          ]
        }
      case 'time':
        // Generate mock heatmap data
        const hours = ['00a', '02a', '04a', '06a', '08a', '10a', '12p', '14p', '16p', '18p', '20p', '22p']
        const days = ['06-13', '06-14', '06-15', '06-16', '06-17']
        const data = []
        for (let i = 0; i < days.length; i++) {
          for (let j = 0; j < hours.length; j++) {
            // make 20p-22p hot
            let val = Math.floor(Math.random() * 50)
            if (j >= 9 && j <= 11) val += 50
            data.push([j, i, val])
          }
        }
        return {
          tooltip: { position: 'top' },
          grid: { height: '50%', top: '10%' },
          xAxis: { type: 'category', data: hours, splitArea: { show: true } },
          yAxis: { type: 'category', data: days, splitArea: { show: true } },
          visualMap: { min: 0, max: 100, calculable: true, orient: 'horizontal', left: 'center', bottom: '15%', inRange: { color: ['#ebedf0', '#c6e48b', '#7bc96f', '#239a3b', '#196127'] } },
          series: [{
            name: '核销金额(万)',
            type: 'heatmap',
            data: data,
            label: { show: true },
            emphasis: { itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0, 0, 0, 0.5)' } }
          }]
        }
      default:
        return {}
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 text-primary mb-2">
        <Layers className="w-6 h-6" />
        <h2 className="font-bold text-xl">多维拆解分析</h2>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex space-x-4 mb-8 border-b border-gray-100 pb-4">
          {dimensions.map(dim => (
            <button
              key={dim.id}
              onClick={() => setActiveDimension(dim.id)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeDimension === dim.id
                  ? 'bg-blue-50 text-blue-600 border border-blue-200'
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-transparent'
              }`}
            >
              {dim.label}
            </button>
          ))}
        </div>

        {activeDimension === 'coupon' && (
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 h-[400px]">
              <ReactECharts option={getOption()} style={{ height: '100%', width: '100%' }} />
            </div>
            <div className="col-span-1 bg-gray-50 p-5 rounded-lg border border-gray-200">
              <h4 className="font-bold text-gray-800 mb-4">满300减50券 洞察</h4>
              <ul className="space-y-4 text-sm text-gray-600">
                <li className="flex justify-between"><span className="text-gray-500">渠道贡献TOP1</span><span className="font-medium text-gray-800">推荐 (45%)</span></li>
                <li className="flex justify-between"><span className="text-gray-500">异常用户占比</span><span className="font-medium text-red-500">8.2% (偏高)</span></li>
                <li className="flex justify-between"><span className="text-gray-500">ROI 代理指标</span><span className="font-medium text-green-600">4.5</span></li>
              </ul>
              <div className="mt-6 p-3 bg-blue-50 text-blue-700 rounded text-xs border border-blue-100">
                建议：该券种在推荐渠道消耗过快，且异常用户占比偏高，建议收紧推荐渠道的发放策略。
              </div>
            </div>
          </div>
        )}

        {activeDimension === 'channel' && (
          <div className="h-[400px]">
            <div className="text-xs text-gray-500 mb-2">快速判断：哪个渠道提效最好？哪个渠道可以控量？</div>
            <ReactECharts option={getOption()} style={{ height: '100%', width: '100%' }} />
          </div>
        )}

        {activeDimension === 'user' && (
          <div className="grid grid-cols-2 gap-6">
            <div className="h-[400px]">
              <ReactECharts option={getOption()} style={{ height: '100%', width: '100%' }} />
            </div>
            <div className="flex flex-col justify-center space-y-4">
              <div className="p-4 bg-red-50 border border-red-100 rounded-lg">
                <h4 className="font-bold text-red-700 mb-2">低效高消耗风险提示</h4>
                <p className="text-sm text-red-600">
                  当前「羊毛党/低效用户」群体消耗占比达到 15%，但 ROI 仅为 0.8。该群体主要通过「搜索」渠道领取无门槛券。建议立即开启防刷黑名单过滤。
                </p>
              </div>
              <div className="p-4 bg-green-50 border border-green-100 rounded-lg">
                <h4 className="font-bold text-green-700 mb-2">高价值人群提效机会</h4>
                <p className="text-sm text-green-600">
                  「高价值老客」目前预算占比偏低，但 ROI 极高 (5.2)。建议在结算页对该群体定向增发满减券，以提升客单价。
                </p>
              </div>
            </div>
          </div>
        )}

        {activeDimension === 'time' && (
          <div className="h-[400px]">
            <div className="text-xs text-gray-500 mb-2">异常时段热力图 (深色代表消耗较高)</div>
            <ReactECharts option={getOption()} style={{ height: '100%', width: '100%' }} />
          </div>
        )}
      </div>
    </div>
  )
}
