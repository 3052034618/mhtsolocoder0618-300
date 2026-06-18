import { useNavigate } from 'react-router-dom'
import { StatCard, Card, Icon, Button, EmptyState } from '@/components/ui'
import { ArchiveCard } from '@/components/ArchiveCard'
import { useApp } from '@/context/AppContext'
import { formatDate, getDynasty, getTypeLabel } from '@/lib/utils'

export default function Dashboard() {
  const navigate = useNavigate()
  const { archives, accessRequests, exhibitions, currentUser, themes } = useApp()
  const recentArchives = archives.slice(0, 6)
  const pendingRequests = accessRequests.filter(r => r.status === 'pending')
  const publishedExhibitions = exhibitions.filter(e => e.published)

  const yearRange = {
    min: Math.min(...archives.map(a => a.metadata.year)),
    max: Math.max(...archives.map(a => a.metadata.year)),
  }

  const typeStats = archives.reduce<Record<string, number>>((acc, a) => {
    acc[a.metadata.type] = (acc[a.metadata.type] || 0) + 1
    return acc
  }, {})

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-ink-900 mb-2">
          欢迎回来，{currentUser.displayName}
        </h1>
        <p className="text-ink-500">{formatDate(new Date())} · 今天是您使用本系统的好日子</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon="Archive" label="档案总数" value={archives.length} trend="较上月 +12 件" color="bg-vermilion-100" />
        <StatCard icon="FileText" label="已OCR识别" value={`${Math.floor(archives.filter(a => a.files.some(f => f.ocrResult)).length / archives.length * 100)}%`} description="全文可检索" color="bg-blue-100" />
        <StatCard icon="Users" label="相关人物" value="128" color="bg-purple-100" />
        <StatCard icon="Sparkles" label="在线展览" value={publishedExhibitions.length} color="bg-amber-100" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-serif font-semibold text-ink-900">档案年代分布</h2>
            <Button variant="ghost" size="sm" onClick={() => navigate('/timeline')}>
              查看时间轴 <Icon name="ChevronRight" size={16} />
            </Button>
          </div>
          <div className="space-y-3">
            {['先秦', '秦汉', '魏晋南北朝', '隋唐', '宋元', '明', '清', '民国', '中华人民共和国'].map(d => {
              const count = archives.filter(a => getDynasty(a.metadata.year) === d).length
              const maxCount = Math.max(...['先秦', '秦汉', '魏晋南北朝', '隋唐', '宋元', '明', '清', '民国', '中华人民共和国'].map(dy => archives.filter(a => getDynasty(a.metadata.year) === dy).length))
              return (
                <div key={d} className="flex items-center gap-3">
                  <span className="w-28 text-sm text-ink-600 font-serif text-right flex-shrink-0">{d}</span>
                  <div className="flex-1 h-6 bg-parchment-100 rounded overflow-hidden relative">
                    <div
                      className="h-full bg-gradient-to-r from-vermilion-500 to-vermilion-400 rounded transition-all duration-500"
                      style={{ width: `${maxCount > 0 ? (count / maxCount) * 100 : 0}%` }}
                    />
                    <span className="absolute inset-0 flex items-center px-2 text-xs text-ink-700 font-medium">
                      {count > 0 && `${count} 件`}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-4 text-sm text-ink-500">
            馆藏档案时间跨度：{yearRange.min}年 — {yearRange.max}年
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-serif font-semibold text-ink-900 mb-4">档案类型分布</h2>
          <div className="space-y-4">
            {Object.entries(typeStats).map(([type, count]) => {
              const pct = (count / archives.length) * 100
              return (
                <div key={type}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-ink-700 flex items-center gap-1.5">
                      <Icon name={type === 'photo' ? 'Image' : type === 'map' ? 'Map' : type === 'genealogy' ? 'Users' : type === 'newspaper' ? 'Newspaper' : type === 'artifact' ? 'Package' : 'FileText'} size={14} />
                      {getTypeLabel(type)}
                    </span>
                    <span className="text-ink-500 font-medium">{count} 件 ({pct.toFixed(0)}%)</span>
                  </div>
                  <div className="h-2 bg-parchment-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-parchment-200">
            <h3 className="text-sm font-medium text-ink-700 mb-3">热门主题</h3>
            <div className="flex flex-wrap gap-2">
              {themes.slice(0, 6).map(t => (
                <button
                  key={t.id}
                  onClick={() => navigate(`/themes/${t.id}`)}
                  className="px-2.5 py-1 rounded-full text-xs border transition-all hover:shadow-sm"
                  style={{ backgroundColor: `${t.color}15`, color: t.color, borderColor: `${t.color}40` }}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-serif font-semibold text-ink-900">最新入库档案</h2>
            <Button variant="ghost" size="sm" onClick={() => navigate('/archives')}>
              全部档案 <Icon name="ChevronRight" size={16} />
            </Button>
          </div>
          {recentArchives.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {recentArchives.map(a => (
                <ArchiveCard key={a.metadata.id} archive={a} />
              ))}
            </div>
          ) : (
            <EmptyState title="暂无档案" description="点击右上角上传第一份档案" />
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-serif font-semibold text-ink-900">待办事项</h2>
            <Button variant="ghost" size="sm" onClick={() => navigate('/requests')}>
              全部 <Icon name="ChevronRight" size={16} />
            </Button>
          </div>
          <Card className="p-0 overflow-hidden">
            {pendingRequests.length > 0 ? (
              <ul className="divide-y divide-parchment-200">
                {pendingRequests.map(r => (
                  <li key={r.id} className="p-4 hover:bg-parchment-50 cursor-pointer" onClick={() => navigate('/requests')}>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                        <Icon name="AlertCircle" size={16} className="text-amber-700" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-ink-900 line-clamp-1">
                          {r.userName} 申请查阅档案
                        </p>
                        <p className="text-xs text-ink-500 mt-0.5 line-clamp-1">{r.purpose}</p>
                        <p className="text-xs text-ink-400 mt-1">{formatDate(r.requestedAt)}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState icon="Check" title="暂无待办" description="一切进展顺利" />
            )}
          </Card>

          <h2 className="text-lg font-serif font-semibold text-ink-900 mb-4 mt-6">精选数字展览</h2>
          <div className="space-y-3">
            {publishedExhibitions.map(e => (
              <Card key={e.id} onClick={() => navigate(`/exhibitions/${e.id}`)} className="p-0 overflow-hidden cursor-pointer group">
                <div className="flex gap-3 p-3">
                  <div className="w-20 h-20 rounded overflow-hidden flex-shrink-0 bg-parchment-100">
                    <img src={e.coverImage} alt={e.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif font-semibold text-sm text-ink-900 line-clamp-1 group-hover:text-vermilion-700">{e.title}</h3>
                    {e.subtitle && <p className="text-xs text-ink-500 line-clamp-1 mt-0.5">{e.subtitle}</p>}
                    <p className="text-xs text-ink-400 mt-1">策展人：{e.curator}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
