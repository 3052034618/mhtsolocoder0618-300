import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon, Card, Tag, Badge, Button, Select } from '@/components/ui'
import { useApp } from '@/context/AppContext'
import { formatYear, getDynasty, getTypeIcon, getTypeLabel, truncateText } from '@/lib/utils'
import { cn } from '@/lib/utils'

const dynasties = ['先秦', '秦汉', '魏晋南北朝', '隋唐', '宋元', '明', '清', '民国', '中华人民共和国']

export default function Timeline() {
  const navigate = useNavigate()
  const { archives, themes } = useApp()
  const [selectedDynasty, setSelectedDynasty] = useState<string>('')
  const [selectedTheme, setSelectedTheme] = useState('')
  const [selectedType, setSelectedType] = useState('')

  const filtered = useMemo(() => {
    let result = [...archives]
    if (selectedDynasty) result = result.filter(a => getDynasty(a.metadata.year) === selectedDynasty)
    if (selectedTheme) result = result.filter(a => a.relatedThemes.some(t => t.id === selectedTheme))
    if (selectedType) result = result.filter(a => a.metadata.type === selectedType)
    return result.sort((a, b) => a.metadata.year - b.metadata.year)
  }, [archives, selectedDynasty, selectedTheme, selectedType])

  const groupedByDynasty = useMemo(() => {
    const groups: Record<string, typeof archives> = {}
    filtered.forEach(a => {
      const d = getDynasty(a.metadata.year)
      if (!groups[d]) groups[d] = []
      groups[d].push(a)
    })
    return groups
  }, [filtered])

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-serif font-bold text-ink-900 mb-1">历史时间轴</h1>
        <p className="text-sm text-ink-500">穿越千年时光，串联地方历史脉络</p>
      </div>

      <Card className="p-4 mb-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 flex-1">
            <button
              onClick={() => setSelectedDynasty('')}
              className={cn(
                'px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-all border',
                !selectedDynasty ? 'bg-vermilion-600 text-white border-vermilion-600' : 'bg-white text-ink-600 border-parchment-300 hover:border-parchment-400'
              )}
            >
              全部
            </button>
            {dynasties.map(d => {
              const count = archives.filter(a => getDynasty(a.metadata.year) === d).length
              if (count === 0) return null
              return (
                <button
                  key={d}
                  onClick={() => setSelectedDynasty(d)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-all border',
                    selectedDynasty === d ? 'bg-vermilion-600 text-white border-vermilion-600' : 'bg-white text-ink-600 border-parchment-300 hover:border-parchment-400'
                  )}
                >
                  {d} <span className="ml-1 text-xs opacity-70">({count})</span>
                </button>
              )
            })}
          </div>
          <Select value={selectedTheme} onChange={e => setSelectedTheme(e.target.value)} className="w-40">
            <option value="">全部主题</option>
            {themes.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </Select>
          <Select value={selectedType} onChange={e => setSelectedType(e.target.value)} className="w-32">
            <option value="">全部类型</option>
            {['photo', 'document', 'map', 'genealogy', 'newspaper', 'artifact'].map(t => (
              <option key={t} value={t}>{getTypeLabel(t)}</option>
            ))}
          </Select>
        </div>
      </Card>

      <div className="relative">
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-vermilion-200 via-vermilion-400 to-vermilion-200" />

        <div className="space-y-12">
          {dynasties.map(dynasty => {
            const items = groupedByDynasty[dynasty]
            if (!items || items.length === 0) return null

            return (
              <div key={dynasty} className="relative">
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 -top-2">
                  <div className="px-4 py-1.5 bg-vermilion-600 text-white rounded-full text-sm font-semibold shadow-lg whitespace-nowrap font-serif">
                    {dynasty}
                  </div>
                </div>

                <div className="pt-12 space-y-6">
                  {items.map((archive, idx) => {
                    const isLeft = idx % 2 === 0
                    const meta = archive.metadata
                    return (
                      <div key={meta.id} className={cn(
                        'relative flex items-center',
                        'md:flex-row md:justify-center'
                      )}>
                        <div className={cn(
                          'w-full md:w-[calc(50%-2rem)]',
                          isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8 md:order-3'
                        )}>
                          <Card
                            onClick={() => navigate(`/archives/${meta.id}`)}
                            className="overflow-hidden hover:shadow-lg transition-all cursor-pointer group"
                          >
                            <div className={cn('flex gap-4 p-4', isLeft && 'md:flex-row-reverse')}>
                              {archive.files[0] && (
                                <div className="w-24 h-24 flex-shrink-0 rounded overflow-hidden bg-parchment-100">
                                  <img src={archive.files[0].thumbnailUrl} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                              )}
                              <div className="flex-1 min-w-0">
                                <div className={cn('flex flex-wrap gap-1.5 mb-1.5', isLeft && 'md:justify-end')}>
                                  <span className="text-xs font-serif text-vermilion-600 font-semibold">
                                    {formatYear(meta.year, meta.yearPrecision, meta.yearEnd)}
                                  </span>
                                  <Badge color="bg-parchment-100 text-ink-700">
                                    <Icon name={getTypeIcon(meta.type)} size={10} className="mr-0.5" />
                                    {getTypeLabel(meta.type)}
                                  </Badge>
                                </div>
                                <h3 className="font-serif font-semibold text-ink-900 line-clamp-1 group-hover:text-vermilion-700 transition-colors">
                                  {meta.title}
                                </h3>
                                <p className="text-xs text-ink-500 line-clamp-2 mt-1">{truncateText(meta.description, 80)}</p>
                                <div className={cn('flex flex-wrap gap-1 mt-2', isLeft && 'md:justify-end')}>
                                  {archive.relatedThemes.slice(0, 3).map(t => (
                                    <Tag key={t.id} className="text-[10px] py-0.5"
                                      style={{ backgroundColor: `${t.color}15`, color: t.color, borderColor: `${t.color}40` }}>
                                      {t.name}
                                    </Tag>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </Card>
                        </div>

                        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-vermilion-500 border-4 border-parchment-50 shadow-lg z-10" />
                        <div className="flex md:hidden absolute left-8 -translate-x-1/2 w-3 h-3 rounded-full bg-vermilion-500 border-2 border-parchment-50 shadow z-10" />
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-sm text-ink-500 mb-3">共展示 {filtered.length} 件档案，跨越千年历史</p>
        <Button variant="secondary" onClick={() => navigate('/archives')}>
          <Icon name="Archive" size={16} /> 浏览全部档案
        </Button>
      </div>
    </div>
  )
}
