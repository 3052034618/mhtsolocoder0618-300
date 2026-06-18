import { useNavigate } from 'react-router-dom'
import { Card, Icon, Tag, Badge } from './ui'
import type { Archive } from '@/types'
import { formatYear, getTypeIcon, getTypeLabel, truncateText, getAccessLevelLabel, getAccessLevelColor } from '@/lib/utils'

interface ArchiveCardProps {
  archive: Archive
  viewMode?: 'grid' | 'list'
}

export function ArchiveCard({ archive, viewMode = 'grid' }: ArchiveCardProps) {
  const navigate = useNavigate()
  const meta = archive.metadata
  const coverFile = archive.files[0]

  if (viewMode === 'list') {
    return (
      <Card onClick={() => navigate(`/archives/${meta.id}`)} className="p-4 flex gap-4 items-start">
        {coverFile && (
          <div className="w-28 h-28 flex-shrink-0 rounded-md overflow-hidden bg-parchment-100">
            <img src={coverFile.thumbnailUrl} alt={meta.title} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2 mb-1">
            <Badge color="bg-parchment-100 text-ink-700">
              <Icon name={getTypeIcon(meta.type)} size={12} className="mr-1" />
              {getTypeLabel(meta.type)}
            </Badge>
            <Badge color={getAccessLevelColor(meta.accessLevel)}>{getAccessLevelLabel(meta.accessLevel)}</Badge>
            <span className="text-sm text-ink-500 font-serif">
              {formatYear(meta.year, meta.yearPrecision, meta.yearEnd)}
            </span>
          </div>
          <h3 className="font-serif font-semibold text-ink-900 text-lg mb-1 hover:text-vermilion-700 transition-colors">
            {meta.title}
          </h3>
          <p className="text-sm text-ink-600 line-clamp-2 mb-2">{truncateText(meta.description, 150)}</p>
          <div className="flex flex-wrap gap-1.5">
            {archive.relatedThemes.slice(0, 4).map(t => (
              <Tag key={t.id} className="text-xs">{t.name}</Tag>
            ))}
            {archive.relatedPeople.slice(0, 3).map(p => (
              <Tag key={p.id} className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                <Icon name="User" size={10} className="mr-1" />{p.name}
              </Tag>
            ))}
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card onClick={() => navigate(`/archives/${meta.id}`)} className="overflow-hidden group">
      <div className="aspect-[4/3] bg-parchment-100 relative overflow-hidden">
        {coverFile ? (
          <img
            src={coverFile.thumbnailUrl}
            alt={meta.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Icon name={getTypeIcon(meta.type)} size={48} className="text-parchment-400" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-2 left-2 right-2 flex justify-between items-start">
          <Badge color="bg-white/90 backdrop-blur text-ink-800">
            <Icon name={getTypeIcon(meta.type)} size={12} className="mr-1" />
            {getTypeLabel(meta.type)}
          </Badge>
          <Badge color={getAccessLevelColor(meta.accessLevel).replace('100', '200/90 backdrop-blur')}>
            {getAccessLevelLabel(meta.accessLevel)}
          </Badge>
        </div>
        <div className="absolute bottom-2 left-2 right-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
          <p className="text-white text-sm font-serif">{formatYear(meta.year, meta.yearPrecision, meta.yearEnd)} · {meta.source}</p>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-serif font-semibold text-ink-900 mb-1 line-clamp-1 group-hover:text-vermilion-700 transition-colors">
          {meta.title}
        </h3>
        <p className="text-sm text-ink-500 mb-3 line-clamp-2">{truncateText(meta.description, 80)}</p>
        <div className="flex flex-wrap gap-1">
          {archive.relatedThemes.slice(0, 3).map(t => (
            <Tag key={t.id} className="text-xs"
              style={{ backgroundColor: `${t.color}15`, color: t.color, borderColor: `${t.color}40` }}>
              {t.name}
            </Tag>
          ))}
          {archive.relatedPeople.length > 0 && (
            <span className="text-xs text-ink-400 flex items-center ml-auto">
              <Icon name="Users" size={12} className="mr-1" />
              {archive.relatedPeople.length}
            </span>
          )}
        </div>
      </div>
    </Card>
  )
}
