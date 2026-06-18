import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon, Card, Tag, EmptyState } from '@/components/ui'
import { useApp } from '@/context/AppContext'
import { formatYear, getTypeLabel, truncateText } from '@/lib/utils'
import { cn } from '@/lib/utils'

export default function Geography() {
  const navigate = useNavigate()
  const { archives, places } = useApp()
  const [selectedPlace, setSelectedPlace] = useState<string | null>(null)

  const getPlaceArchives = (placeId: string) => archives.filter(a => a.relatedPlaces.some(p => p.id === placeId))

  const selected = selectedPlace ? places.find(p => p.id === selectedPlace) : null
  const selectedArchives = selectedPlace ? getPlaceArchives(selectedPlace) : []

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-serif font-bold text-ink-900 mb-1">地域浏览</h1>
        <p className="text-sm text-ink-500">按地理空间探索地方历史档案</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="p-0 overflow-hidden">
            <div className="relative bg-gradient-to-br from-parchment-100 via-parchment-50 to-amber-50" style={{ minHeight: '500px' }}>
              <div className="absolute inset-0 opacity-30 bg-paper-texture" />
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#c7ac5733" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />

                <path
                  d="M 100 400 Q 200 350 300 380 T 500 320 T 700 360 L 700 420 Q 500 450 300 430 T 100 450 Z"
                  fill="#4c9a5e22"
                  stroke="#4c9a5e66"
                  strokeWidth="1.5"
                  className="animate-pulse"
                />
                <text x="400" y="440" textAnchor="middle" className="fill-ink-600 font-serif text-sm">湘江</text>

                {places.map((place, idx) => {
                  const positions = [
                    { x: 350, y: 200 },
                    { x: 340, y: 180 },
                    { x: 550, y: 300 },
                    { x: 400, y: 380 },
                    { x: 480, y: 420 },
                    { x: 150, y: 280 },
                  ]
                  const pos = positions[idx] || { x: 100, y: 100 }
                  const count = getPlaceArchives(place.id).length
                  const isSelected = selectedPlace === place.id

                  return (
                    <g
                      key={place.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedPlace(isSelected ? null : place.id)}
                    >
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={8 + count * 1.5}
                        fill={isSelected ? '#dc2626' : '#c7ac57'}
                        className={cn('transition-all', isSelected ? 'opacity-100' : 'opacity-70 hover:opacity-100')}
                      />
                      <circle cx={pos.x} cy={pos.y} r={8 + count * 1.5 + 4} fill="none" stroke={isSelected ? '#dc2626' : '#c7ac57'} strokeWidth="1" opacity="0.4" />
                      <text
                        x={pos.x}
                        y={pos.y - (12 + count * 1.5)}
                        textAnchor="middle"
                        className={cn('font-serif text-sm font-medium', isSelected ? 'fill-vermilion-700' : 'fill-ink-700')}
                      >
                        {place.name}
                      </text>
                      <text x={pos.x} y={pos.y + 4} textAnchor="middle" className="fill-white text-[10px] font-bold">
                        {count}
                      </text>
                    </g>
                  )
                })}
              </svg>

              <div className="absolute bottom-4 left-4 p-3 bg-white/80 backdrop-blur rounded-lg border border-parchment-300">
                <p className="text-xs text-ink-500 mb-2">图例</p>
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-3 h-3 rounded-full bg-vermilion-500" /> 当前选中
                </div>
                <div className="flex items-center gap-2 text-xs mt-1">
                  <span className="w-3 h-3 rounded-full bg-parchment-500" /> 档案地点
                </div>
                <p className="text-[10px] text-ink-400 mt-2">圆点大小表示档案数量</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="p-4">
            <h3 className="font-serif font-semibold text-ink-900 mb-3 flex items-center gap-2">
              <Icon name="Globe" size={18} />
              地区列表
            </h3>
            <div className="space-y-1.5 max-h-[200px] overflow-y-auto">
              {places.map(p => {
                const count = getPlaceArchives(p.id).length
                const isSelected = selectedPlace === p.id
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPlace(isSelected ? null : p.id)}
                    className={cn(
                      'w-full flex items-center gap-2 p-2.5 rounded-lg text-left transition-all border',
                      isSelected ? 'bg-vermilion-50 border-vermilion-300' : 'bg-white border-transparent hover:bg-parchment-50 hover:border-parchment-200'
                    )}
                  >
                    <Icon name="MapPin" size={16} className={isSelected ? 'text-vermilion-600' : 'text-ink-400'} />
                    <div className="flex-1 min-w-0">
                      <p className={cn('text-sm font-medium', isSelected ? 'text-vermilion-700' : 'text-ink-800')}>{p.name}</p>
                      {p.hierarchy && <p className="text-[10px] text-ink-400 truncate">{p.hierarchy.join(' / ')}</p>}
                    </div>
                    <span className={cn('text-xs px-2 py-0.5 rounded-full', isSelected ? 'bg-vermilion-100 text-vermilion-700' : 'bg-parchment-100 text-ink-500')}>
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </Card>

          {selected ? (
            <Card className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-serif font-semibold text-ink-900 text-lg">{selected.name}</h3>
                  {selected.hierarchy && <p className="text-xs text-ink-500">{selected.hierarchy.join(' / ')}</p>}
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-vermilion-100 text-vermilion-700 font-medium">
                  {selectedArchives.length} 件档案
                </span>
              </div>
              {selected.description && <p className="text-sm text-ink-600">{selected.description}</p>}
              <Divider />
              <h4 className="text-xs font-medium text-ink-500 mb-2">相关档案</h4>
              {selectedArchives.length > 0 ? (
                <div className="space-y-2 max-h-80 overflow-y-auto">
                  {selectedArchives.map(a => (
                    <div
                      key={a.metadata.id}
                      onClick={() => navigate(`/archives/${a.metadata.id}`)}
                      className="flex gap-2 p-2 rounded-lg hover:bg-parchment-50 cursor-pointer transition-colors"
                    >
                      {a.files[0] && (
                        <div className="w-12 h-12 flex-shrink-0 rounded overflow-hidden bg-parchment-100">
                          <img src={a.files[0].thumbnailUrl} alt="" className="w-full h-full object-cover" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-vermilion-600 font-serif">
                          {formatYear(a.metadata.year, a.metadata.yearPrecision, a.metadata.yearEnd)}
                        </p>
                        <p className="text-sm font-medium text-ink-800 line-clamp-1">{a.metadata.title}</p>
                        <p className="text-[10px] text-ink-400">{getTypeLabel(a.metadata.type)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState icon="Archive" title="暂无该地区档案" />
              )}
            </Card>
          ) : (
            <Card className="p-6">
              <EmptyState icon="MapPin" title="选择地点" description="点击地图上的圆点或从左侧列表选择一个地区，查看该地区相关的历史档案" />
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

function Divider() {
  return <div className="h-px bg-parchment-200 my-3" />
}
