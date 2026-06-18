import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon, Card, Tag, Avatar, EmptyState } from '@/components/ui'
import { useApp } from '@/context/AppContext'
import { formatYear, truncateText } from '@/lib/utils'
import { cn } from '@/lib/utils'

export default function People() {
  const navigate = useNavigate()
  const { people, archives } = useApp()
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selected = people.find(p => p.id === selectedId)
  const relatedArchives = selectedId ? archives.filter(a => a.relatedPeople.some(p => p.id === selectedId)) : []

  const getPersonArchives = (personId: string) => archives.filter(a => a.relatedPeople.some(p => p.id === personId))

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-serif font-bold text-ink-900 mb-1">人物档案</h1>
        <p className="text-sm text-ink-500">探索与地方历史相关的重要人物</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {people.map(p => {
          const count = getPersonArchives(p.id).length
          const isSelected = selectedId === p.id
          return (
            <Card
              key={p.id}
              onClick={() => setSelectedId(isSelected ? null : p.id)}
              className={cn(
                'p-5 cursor-pointer transition-all hover:shadow-md',
                isSelected && 'ring-2 ring-vermilion-500'
              )}
            >
              <div className="flex items-start gap-4">
                <Avatar name={p.name} size="lg" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif font-bold text-lg text-ink-900">{p.name}</h3>
                  {p.role && <p className="text-sm text-vermilion-600 mb-1">{p.role}</p>}
                  {(p.birthYear || p.deathYear) && (
                    <p className="text-xs text-ink-500 font-serif">
                      {p.birthYear || '?'} — {p.deathYear || '?'}
                    </p>
                  )}
                  {p.description && <p className="text-sm text-ink-600 line-clamp-2 mt-2">{p.description}</p>}
                  <div className="mt-3">
                    <Tag className="text-xs bg-parchment-100">
                      <Icon name="Archive" size={10} className="mr-1" />
                      相关档案 {count} 件
                    </Tag>
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {selected ? (
        <Card className="p-6">
          <div className="flex items-start gap-6 mb-6">
            <Avatar name={selected.name} size="lg" />
            <div className="flex-1">
              <h2 className="text-2xl font-serif font-bold text-ink-900 mb-1">{selected.name}</h2>
              {selected.role && <p className="text-vermilion-600 font-medium mb-1">{selected.role}</p>}
              {(selected.birthYear || selected.deathYear) && (
                <p className="text-ink-500 font-serif">
                  {selected.birthYear || '?'}年 — {selected.deathYear || '?'}年
                </p>
              )}
              {selected.description && (
                <p className="text-ink-600 mt-3 leading-relaxed max-w-3xl">{selected.description}</p>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-parchment-200">
            <h3 className="font-serif font-semibold text-ink-900 mb-4 flex items-center gap-2">
              <Icon name="Archive" size={18} />
              相关档案 <span className="text-sm font-normal text-ink-400">({relatedArchives.length} 件)</span>
            </h3>

            {relatedArchives.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatedArchives.map(a => (
                  <div
                    key={a.metadata.id}
                    onClick={() => navigate(`/archives/${a.metadata.id}`)}
                    className="p-3 rounded-lg border border-parchment-200 hover:border-vermilion-400 hover:bg-parchment-50 cursor-pointer transition-all flex gap-3"
                  >
                    {a.files[0] && (
                      <div className="w-16 h-16 flex-shrink-0 rounded overflow-hidden bg-parchment-100">
                        <img src={a.files[0].thumbnailUrl} alt="" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-vermilion-600 font-serif">
                        {formatYear(a.metadata.year, a.metadata.yearPrecision, a.metadata.yearEnd)}
                      </p>
                      <h4 className="font-serif font-medium text-ink-900 text-sm line-clamp-1">{a.metadata.title}</h4>
                      <p className="text-xs text-ink-500 line-clamp-2 mt-0.5">{truncateText(a.metadata.description, 50)}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState icon="Archive" title="暂无相关档案" />
            )}
          </div>
        </Card>
      ) : (
        <Card className="p-12">
          <EmptyState icon="Users" title="选择一位历史人物" description="点击上方人物卡片，查看其详细信息及相关历史档案" />
        </Card>
      )}
    </div>
  )
}
