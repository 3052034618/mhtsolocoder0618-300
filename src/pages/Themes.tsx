import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Icon, Card, Tag, EmptyState } from '@/components/ui'
import { useApp } from '@/context/AppContext'
import { formatYear, getTypeLabel, getTypeIcon, truncateText } from '@/lib/utils'
import { cn } from '@/lib/utils'

export default function Themes() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { themes, archives } = useApp()
  const [selectedId, setSelectedId] = useState(id || '')

  const selectedTheme = themes.find(t => t.id === selectedId)
  const themeArchives = selectedId ? archives.filter(a => a.relatedThemes.some(t => t.id === selectedId)) : []

  const getArchiveCount = (themeId: string) => archives.filter(a => a.relatedThemes.some(t => t.id === themeId)).length

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-serif font-bold text-ink-900 mb-1">主题分类</h1>
        <p className="text-sm text-ink-500">按专题浏览历史档案，构建知识体系</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        {themes.map(t => {
          const count = getArchiveCount(t.id)
          const isSelected = selectedId === t.id
          return (
            <Card
              key={t.id}
              onClick={() => setSelectedId(isSelected ? '' : t.id)}
              className={cn(
                'p-4 cursor-pointer transition-all border-2',
                isSelected ? 'border-transparent shadow-lg' : 'border-transparent hover:shadow-md',
                !isSelected && 'hover:scale-[1.02]'
              )}
              style={isSelected ? { backgroundColor: `${t.color}10`, borderColor: t.color } : {}}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${t.color}20` }}>
                  <Icon name="Tags" size={20} style={{ color: t.color }} />
                </div>
                <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: `${t.color}20`, color: t.color }}>
                  {count} 件
                </span>
              </div>
              <h3 className="font-serif font-semibold text-ink-900 mb-1" style={isSelected ? { color: t.color } : {}}>
                {t.name}
              </h3>
              {t.description && <p className="text-xs text-ink-500 line-clamp-2">{t.description}</p>}
            </Card>
          )
        })}
      </div>

      {selectedTheme ? (
        <div>
          <Card className="p-6 mb-6" style={{ background: `linear-gradient(135deg, ${selectedTheme.color}10 0%, transparent 100%)` }}>
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${selectedTheme.color}20` }}>
                <Icon name="Tags" size={32} style={{ color: selectedTheme.color }} />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-serif font-bold text-ink-900 mb-1" style={{ color: selectedTheme.color }}>
                  {selectedTheme.name}
                </h2>
                {selectedTheme.description && (
                  <p className="text-ink-600 max-w-2xl">{selectedTheme.description}</p>
                )}
                <p className="text-sm text-ink-500 mt-2">
                  共收录 <span className="font-semibold" style={{ color: selectedTheme.color }}>{themeArchives.length}</span> 件相关档案
                </p>
              </div>
            </div>
          </Card>

          {themeArchives.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {themeArchives.map(a => {
                const meta = a.metadata
                return (
                  <Card key={meta.id} onClick={() => navigate(`/archives/${meta.id}`)} className="overflow-hidden cursor-pointer group">
                    <div className="aspect-[4/3] bg-parchment-100 relative overflow-hidden">
                      {a.files[0] && (
                        <img src={a.files[0].thumbnailUrl} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      )}
                      <div className="absolute top-2 left-2 flex gap-1.5">
                        <span className="text-xs font-serif font-semibold text-white bg-ink-900/70 backdrop-blur px-2 py-0.5 rounded">
                          {formatYear(meta.year, meta.yearPrecision, meta.yearEnd)}
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <Tag className="text-[10px]" style={{ backgroundColor: `${selectedTheme.color}15`, color: selectedTheme.color, borderColor: `${selectedTheme.color}40` }}>
                          <Icon name={getTypeIcon(meta.type)} size={10} className="mr-1" />
                          {getTypeLabel(meta.type)}
                        </Tag>
                      </div>
                      <h3 className="font-serif font-semibold text-ink-900 line-clamp-1 group-hover:text-vermilion-700 transition-colors">
                        {meta.title}
                      </h3>
                      <p className="text-xs text-ink-500 line-clamp-2 mt-1">{truncateText(meta.description, 60)}</p>
                      {a.relatedPeople.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {a.relatedPeople.slice(0, 3).map(p => (
                            <span key={p.id} className="text-[10px] text-ink-500 bg-parchment-100 px-1.5 py-0.5 rounded">
                              {p.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Card>
                )
              })}
            </div>
          ) : (
            <EmptyState icon="Archive" title="该主题下暂无档案" />
          )}
        </div>
      ) : (
        <Card className="p-12">
          <EmptyState
            icon="Tags"
            title="选择主题开始浏览"
            description="点击上方主题卡片，探索不同历史专题下的珍贵档案"
          />
        </Card>
      )}
    </div>
  )
}
