import { useParams } from 'react-router-dom'
import { Icon, EmptyState } from '@/components/ui'
import { useApp } from '@/context/AppContext'
import { formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

export default function EmbeddedExhibition() {
  const { id } = useParams()
  const { exhibitions, archives } = useApp()

  const exhibition = exhibitions.find(e => e.id === id)

  if (!exhibition) {
    return (
      <div className="min-h-screen bg-parchment-50 flex items-center justify-center p-4">
        <EmptyState icon="Sparkles" title="展览不存在或未发布" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-parchment-50 text-ink-900 font-serif bg-paper-texture">
      <div className="relative h-[50vh] min-h-[320px] overflow-hidden">
        <img src={exhibition.coverImage} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-ink-950/10" />
        <div className="absolute inset-0 flex items-end justify-center pb-12 px-6">
          <div className="text-center max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-white text-xs mb-4 border border-white/20">
              <Icon name="Sparkles" size={12} />
              数字展览
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 leading-tight">
              {exhibition.title}
            </h1>
            {exhibition.subtitle && (
              <p className="text-lg md:text-xl text-parchment-200 font-serif">{exhibition.subtitle}</p>
            )}
            <p className="text-ink-300 text-sm mt-4">策展人：{exhibition.curator}</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-12">
        {exhibition.description && (
          <div className="mb-16 text-center">
            <p className="text-lg text-ink-700 leading-relaxed">{exhibition.description}</p>
          </div>
        )}

        {exhibition.sections.map(section => (
          <div key={section.id} className="mb-20">
            <div className="text-center mb-10">
              <div className="inline-block">
                <h2 className="text-2xl md:text-3xl font-bold text-ink-900 mb-3">{section.title}</h2>
                <div className="w-16 h-0.5 bg-vermilion-600 mx-auto" />
              </div>
              {section.description && (
                <p className="text-ink-600 mt-4 max-w-2xl mx-auto">{section.description}</p>
              )}
            </div>

            <div className="space-y-16">
              {section.items.map((item, idx) => {
                const archive = archives.find(a => a.metadata.id === item.archiveId)
                const isEven = idx % 2 === 0
                return (
                  <div key={item.id} className={cn(
                    'grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center',
                    !isEven && 'md:[&>*:first-child]:order-2'
                  )}>
                    <div className="aspect-[4/3] overflow-hidden rounded-lg shadow-xl">
                      <img src={item.archiveFileUrl} alt={item.archiveTitle} className="w-full h-full object-cover" />
                    </div>
                    <div className={cn('space-y-3', isEven ? 'md:pl-4' : 'md:pr-4')}>
                      <h3 className="text-xl font-bold text-ink-900">{item.archiveTitle}</h3>
                      {archive && (
                        <p className="text-sm text-vermilion-600">
                          {archive.metadata.year}年 · {archive.metadata.source}
                        </p>
                      )}
                      {item.caption && (
                        <p className="text-ink-700 leading-relaxed">{item.caption}</p>
                      )}
                      {archive && (
                        <p className="text-sm text-ink-500 leading-relaxed">{archive.metadata.description}</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}

        {exhibition.curatorNote && (
          <div className="mt-20 p-6 md:p-8 bg-parchment-100 rounded-xl border border-parchment-300">
            <p className="text-sm text-ink-500 mb-2">策展人语</p>
            <p className="text-ink-700 leading-relaxed italic text-lg">"{exhibition.curatorNote}"</p>
            <p className="text-right text-sm text-ink-500 mt-4">—— {exhibition.curator}</p>
          </div>
        )}

        <div className="mt-16 pt-8 border-t border-parchment-300 text-center text-sm text-ink-500">
          <p>© {new Date().getFullYear()} 地方历史档案数字化管理平台</p>
          <p className="mt-1">本展览内容仅供研究学习使用 · 更新于 {formatDate(exhibition.updatedAt)}</p>
        </div>
      </div>
    </div>
  )
}
