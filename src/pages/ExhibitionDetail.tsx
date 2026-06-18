import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Icon, Button, Card, EmptyState, Modal, Input, Label, Textarea } from '@/components/ui'
import { useApp } from '@/context/AppContext'
import { formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

export default function ExhibitionDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { exhibitions, archives } = useApp()
  const [showEmbed, setShowEmbed] = useState(false)
  const [viewMode, setViewMode] = useState<'curate' | 'preview'>('curate')

  const exhibition = exhibitions.find(e => e.id === id)

  if (!exhibition) {
    return (
      <div className="p-6">
        <EmptyState icon="Sparkles" title="展览不存在" />
      </div>
    )
  }

  const embedCode = `<iframe
  src="${window.location.origin}/embed/exhibition/${exhibition.id}"
  width="100%"
  height="800"
  frameborder="0"
  allowfullscreen
  style="border:1px solid #e8dcaf;border-radius:8px;">
</iframe>`

  if (viewMode === 'preview') {
    return (
      <div className="min-h-screen bg-ink-950">
        <div className="sticky top-0 z-20 bg-ink-900/95 backdrop-blur border-b border-ink-800 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="text-ink-300 hover:text-white hover:bg-ink-800" onClick={() => setViewMode('curate')}>
              <Icon name="ChevronLeft" size={18} /> 返回编辑
            </Button>
            <div className="h-5 w-px bg-ink-700" />
            <div>
              <h1 className="font-serif font-bold text-white">{exhibition.title}</h1>
              <p className="text-xs text-ink-400">预览模式 · 模拟嵌入官网效果</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={() => setShowEmbed(true)}>
              <Icon name="Share2" size={16} /> 获取嵌入代码
            </Button>
          </div>
        </div>

        <div className="bg-parchment-50 text-ink-900">
          <div className="relative h-[60vh] overflow-hidden">
            <img src={exhibition.coverImage} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/50 to-ink-950/20" />
            <div className="absolute inset-0 flex items-end justify-center pb-16 px-4">
              <div className="text-center max-w-3xl">
                <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                  {exhibition.title}
                </h1>
                {exhibition.subtitle && (
                  <p className="text-xl text-parchment-200 font-serif mb-6">{exhibition.subtitle}</p>
                )}
                <p className="text-ink-300">策展人：{exhibition.curator}</p>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto px-4 py-12">
            {exhibition.description && (
              <div className="mb-16 text-center">
                <p className="text-lg text-ink-700 leading-relaxed font-serif">{exhibition.description}</p>
              </div>
            )}

            {exhibition.sections.map(section => (
              <div key={section.id} className="mb-20">
                <div className="text-center mb-10">
                  <div className="inline-block">
                    <h2 className="font-serif text-2xl md:text-3xl font-bold text-ink-900 mb-2">{section.title}</h2>
                    <div className="w-16 h-0.5 bg-vermilion-600 mx-auto" />
                  </div>
                  {section.description && (
                    <p className="text-ink-600 mt-4 max-w-2xl mx-auto">{section.description}</p>
                  )}
                </div>

                <div className="space-y-12">
                  {section.items.map((item, idx) => {
                    const archive = archives.find(a => a.metadata.id === item.archiveId)
                    const isEven = idx % 2 === 0
                    return (
                      <div key={item.id} className={cn(
                        'grid grid-cols-1 md:grid-cols-2 gap-8 items-center',
                        !isEven && 'md:[&>*:first-child]:order-2'
                      )}>
                        <div
                          className="aspect-[4/3] overflow-hidden rounded-lg shadow-xl cursor-pointer"
                          onClick={() => window.open(`/archives/${item.archiveId}`, '_blank')}
                        >
                          <img src={item.archiveFileUrl} alt={item.archiveTitle} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                        </div>
                        <div className={cn('space-y-3', isEven ? 'md:pl-4' : 'md:pr-4')}>
                          <h3 className="font-serif text-xl font-bold text-ink-900">{item.archiveTitle}</h3>
                          {archive && (
                            <p className="text-sm text-vermilion-600 font-serif">
                              {archive.metadata.year}年 · {archive.metadata.source}
                            </p>
                          )}
                          {item.caption && (
                            <p className="text-ink-700 leading-relaxed">{item.caption}</p>
                          )}
                          {archive && (
                            <p className="text-sm text-ink-500 line-clamp-3">{archive.metadata.description}</p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}

            {exhibition.curatorNote && (
              <div className="mt-20 p-8 bg-parchment-100 rounded-xl border border-parchment-300">
                <p className="text-sm text-ink-500 mb-2">策展人语</p>
                <p className="text-ink-700 font-serif leading-relaxed italic">"{exhibition.curatorNote}"</p>
                <p className="text-right text-sm text-ink-500 mt-4">—— {exhibition.curator}</p>
              </div>
            )}

            <div className="mt-16 pt-8 border-t border-parchment-300 text-center text-sm text-ink-500">
              <p>© {new Date().getFullYear()} 地方历史档案数字化管理平台 · 本展览内容仅供研究学习使用</p>
              <p className="mt-1">展览更新于 {formatDate(exhibition.updatedAt)}</p>
            </div>
          </div>
        </div>

        <Modal open={showEmbed} onClose={() => setShowEmbed(false)} title="获取嵌入代码" size="md">
          <div className="space-y-4">
            <p className="text-sm text-ink-600">
              将以下代码复制粘贴到您的官网 HTML 中，即可展示本数字展览：
            </p>
            <div className="relative">
              <pre className="bg-ink-900 text-green-400 p-4 rounded-lg text-xs overflow-x-auto font-mono leading-relaxed">
                <code>{embedCode}</code>
              </pre>
              <Button
                size="sm"
                className="absolute top-2 right-2"
                onClick={() => {
                  navigator.clipboard.writeText(embedCode)
                  alert('已复制到剪贴板')
                }}
              >
                <Icon name="Download" size={14} /> 复制代码
              </Button>
            </div>
            <div className="p-3 bg-parchment-100 rounded-lg text-xs text-ink-600">
              <p className="font-medium mb-1">💡 嵌入参数说明：</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>width/height：可根据页面布局调整尺寸</li>
                <li>展览页面为响应式设计，支持移动端自适应</li>
                <li>建议将本平台部署在与官网相同域名下以避免跨域限制</li>
              </ul>
            </div>
          </div>
        </Modal>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-2 mb-4 text-sm text-ink-500">
        <button className="hover:text-vermilion-600" onClick={() => navigate(-1)}>← 返回</button>
        <Icon name="ChevronRight" size={14} />
        <button className="hover:text-vermilion-600" onClick={() => navigate('/exhibitions')}>数字展览</button>
        <Icon name="ChevronRight" size={14} />
        <span className="text-ink-700">{exhibition.title}</span>
      </div>

      <Card className="p-0 overflow-hidden mb-6">
        <div className="relative h-64">
          <img src={exhibition.coverImage} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-serif font-bold text-white mb-2">{exhibition.title}</h1>
                {exhibition.subtitle && <p className="text-parchment-200">{exhibition.subtitle}</p>}
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => setShowEmbed(true)}>
                  <Icon name="Share2" size={16} /> 嵌入代码
                </Button>
                <Button onClick={() => setViewMode('preview')}>
                  <Icon name="Eye" size={16} /> 预览展览
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-ink-500 mb-1">策展人</p>
            <p className="font-medium text-ink-900">{exhibition.curator}</p>
          </div>
          <div>
            <p className="text-xs text-ink-500 mb-1">展区数量</p>
            <p className="font-medium text-ink-900">{exhibition.sections.length} 个</p>
          </div>
          <div>
            <p className="text-xs text-ink-500 mb-1">展品总数</p>
            <p className="font-medium text-ink-900">{exhibition.sections.reduce((s, sec) => s + sec.items.length, 0)} 件</p>
          </div>
          <div>
            <p className="text-xs text-ink-500 mb-1">最后更新</p>
            <p className="font-medium text-ink-900">{formatDate(exhibition.updatedAt)}</p>
          </div>
        </div>
      </Card>

      {exhibition.description && (
        <Card className="p-6 mb-6">
          <h2 className="font-serif font-semibold text-ink-900 mb-3">展览引言</h2>
          <p className="text-ink-700 leading-relaxed">{exhibition.description}</p>
        </Card>
      )}

      <div className="space-y-6">
        {exhibition.sections.map(section => (
          <Card key={section.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="font-serif text-xl font-semibold text-ink-900">{section.title}</h2>
                {section.description && <p className="text-sm text-ink-500 mt-1">{section.description}</p>}
              </div>
              <span className="text-xs text-ink-400 bg-parchment-100 px-2 py-1 rounded">
                {section.items.length} 件展品
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {section.items.map(item => {
                const archive = archives.find(a => a.metadata.id === item.archiveId)
                return (
                  <div
                    key={item.id}
                    onClick={() => archive && navigate(`/archives/${archive.metadata.id}`)}
                    className="group rounded-lg overflow-hidden border border-parchment-200 hover:border-vermilion-400 transition-all cursor-pointer"
                  >
                    <div className="aspect-[4/3] bg-parchment-100 overflow-hidden">
                      <img src={item.archiveFileUrl} alt={item.archiveTitle} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-3">
                      <h4 className="font-serif font-medium text-ink-900 text-sm line-clamp-1 group-hover:text-vermilion-700 transition-colors">
                        {item.archiveTitle}
                      </h4>
                      {item.caption && <p className="text-xs text-ink-500 mt-1 line-clamp-2">{item.caption}</p>}
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        ))}
      </div>

      <Modal open={showEmbed} onClose={() => setShowEmbed(false)} title="获取嵌入代码" size="md">
        <div className="space-y-4">
          <p className="text-sm text-ink-600">将以下代码复制粘贴到您的官网 HTML 中：</p>
          <div className="relative">
            <pre className="bg-ink-900 text-green-400 p-4 rounded-lg text-xs overflow-x-auto font-mono">
              <code>{embedCode}</code>
            </pre>
            <Button size="sm" className="absolute top-2 right-2" onClick={() => { navigator.clipboard.writeText(embedCode); alert('已复制') }}>
              复制代码
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
