import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Icon, Button, Input, Select, Label, Card, Tag, Pagination, EmptyState } from '@/components/ui'
import { ArchiveCard } from '@/components/ArchiveCard'
import { useApp } from '@/context/AppContext'
import { getTypeLabel, getAccessLevelLabel } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { ArchiveType, AccessLevel } from '@/types'

export default function ArchiveList() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { archives, themes, people, places, setSearchKeyword } = useApp()
  const q = searchParams.get('q') || ''

  const [keyword, setKeyword] = useState(q)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'year_desc' | 'year_asc'>('newest')
  const [typeFilter, setTypeFilter] = useState<ArchiveType | ''>('')
  const [accessFilter, setAccessFilter] = useState<AccessLevel | ''>('')
  const [yearFrom, setYearFrom] = useState('')
  const [yearTo, setYearTo] = useState('')
  const [themeFilter, setThemeFilter] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 12

  useEffect(() => {
    setSearchKeyword(keyword)
  }, [keyword, setSearchKeyword])

  const filtered = useMemo(() => {
    let result = [...archives]

    if (keyword.trim()) {
      const kw = keyword.toLowerCase()
      result = result.filter(a => {
        if (a.metadata.title.toLowerCase().includes(kw)) return true
        if (a.metadata.description.toLowerCase().includes(kw)) return true
        if (a.relatedPeople.some(p => p.name.toLowerCase().includes(kw))) return true
        if (a.relatedPlaces.some(p => p.name.toLowerCase().includes(kw))) return true
        if (a.relatedThemes.some(t => t.name.toLowerCase().includes(kw))) return true
        if (a.files.some(f => f.ocrResult && f.ocrResult.text.toLowerCase().includes(kw))) return true
        return false
      })
    }

    if (typeFilter) result = result.filter(a => a.metadata.type === typeFilter)
    if (accessFilter) result = result.filter(a => a.metadata.accessLevel === accessFilter)
    if (themeFilter) result = result.filter(a => a.relatedThemes.some(t => t.id === themeFilter))
    if (yearFrom) result = result.filter(a => a.metadata.year >= parseInt(yearFrom))
    if (yearTo) result = result.filter(a => a.metadata.year <= parseInt(yearTo))

    switch (sortBy) {
      case 'newest': result.sort((a, b) => new Date(b.metadata.createdAt).getTime() - new Date(a.metadata.createdAt).getTime()); break
      case 'oldest': result.sort((a, b) => new Date(a.metadata.createdAt).getTime() - new Date(b.metadata.createdAt).getTime()); break
      case 'year_desc': result.sort((a, b) => b.metadata.year - a.metadata.year); break
      case 'year_asc': result.sort((a, b) => a.metadata.year - b.metadata.year); break
    }

    return result
  }, [archives, keyword, typeFilter, accessFilter, themeFilter, yearFrom, yearTo, sortBy])

  const totalPages = Math.ceil(filtered.length / pageSize)
  const pagedData = filtered.slice((page - 1) * pageSize, page * pageSize)

  const clearFilters = () => {
    setKeyword('')
    setTypeFilter('')
    setAccessFilter('')
    setThemeFilter('')
    setYearFrom('')
    setYearTo('')
    setSearchParams({})
    setPage(1)
  }

  const hasFilters = keyword || typeFilter || accessFilter || themeFilter || yearFrom || yearTo

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-serif font-bold text-ink-900 mb-1">档案库</h1>
        <p className="text-sm text-ink-500">
          共检索到 <span className="font-semibold text-vermilion-600">{filtered.length}</span> 件档案
          {keyword && <span className="ml-2">· 关键词："<span className="font-medium">{keyword}</span>"</span>}
        </p>
      </div>

      <Card className="p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="lg:col-span-2 relative">
            <Icon name="Search" size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <Input
              placeholder="搜索标题、描述、人物、地名…"
              value={keyword}
              onChange={e => { setKeyword(e.target.value); setPage(1) }}
              className="pl-10"
            />
          </div>
          <div>
            <Select value={typeFilter} onChange={e => { setTypeFilter(e.target.value as any); setPage(1) }}>
              <option value="">全部类型</option>
              {(['photo', 'document', 'map', 'genealogy', 'newspaper', 'artifact'] as ArchiveType[]).map(t => (
                <option key={t} value={t}>{getTypeLabel(t)}</option>
              ))}
            </Select>
          </div>
          <div>
            <Select value={accessFilter} onChange={e => { setAccessFilter(e.target.value as any); setPage(1) }}>
              <option value="">全部权限</option>
              {(['public', 'registered', 'researcher', 'staff', 'sensitive'] as AccessLevel[]).map(a => (
                <option key={a} value={a}>{getAccessLevelLabel(a)}</option>
              ))}
            </Select>
          </div>
          <div>
            <Select value={themeFilter} onChange={e => { setThemeFilter(e.target.value); setPage(1) }}>
              <option value="">全部主题</option>
              {themes.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </Select>
          </div>
          <div>
            <Select value={sortBy} onChange={e => setSortBy(e.target.value as any)}>
              <option value="newest">最新入库</option>
              <option value="oldest">最早入库</option>
              <option value="year_desc">年代由近及远</option>
              <option value="year_asc">年代由远及近</option>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3 pt-3 border-t border-parchment-200">
          <div>
            <Label className="text-xs">起始年份</Label>
            <Input type="number" placeholder="如 1800" value={yearFrom} onChange={e => { setYearFrom(e.target.value); setPage(1) }} />
          </div>
          <div>
            <Label className="text-xs">结束年份</Label>
            <Input type="number" placeholder="如 1950" value={yearTo} onChange={e => { setYearTo(e.target.value); setPage(1) }} />
          </div>
          <div className="flex items-end gap-2">
            {hasFilters && (
              <Button variant="ghost" onClick={clearFilters}>
                <Icon name="X" size={16} /> 清除筛选
              </Button>
            )}
            <div className="ml-auto flex gap-1 bg-parchment-100 rounded-lg p-1">
              <button
                className={cn('p-1.5 rounded transition-colors', viewMode === 'grid' ? 'bg-white shadow-sm text-ink-900' : 'text-ink-500')}
                onClick={() => setViewMode('grid')}
              >
                <Icon name="LayoutDashboard" size={18} />
              </button>
              <button
                className={cn('p-1.5 rounded transition-colors', viewMode === 'list' ? 'bg-white shadow-sm text-ink-900' : 'text-ink-500')}
                onClick={() => setViewMode('list')}
              >
                <Icon name="FileText" size={18} />
              </button>
            </div>
          </div>
        </div>

        {hasFilters && (
          <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-parchment-200">
            <span className="text-sm text-ink-500 self-center">当前筛选：</span>
            {keyword && <Tag removable onRemove={() => { setKeyword(''); setSearchParams({}) }}>关键词：{keyword}</Tag>}
            {typeFilter && <Tag removable onRemove={() => setTypeFilter('')}>{getTypeLabel(typeFilter)}</Tag>}
            {accessFilter && <Tag removable onRemove={() => setAccessFilter('')}>{getAccessLevelLabel(accessFilter)}</Tag>}
            {themeFilter && <Tag removable onRemove={() => setThemeFilter('')}>{themes.find(t => t.id === themeFilter)?.name}</Tag>}
            {yearFrom && <Tag removable onRemove={() => setYearFrom('')}>≥ {yearFrom}年</Tag>}
            {yearTo && <Tag removable onRemove={() => setYearTo('')}>≤ {yearTo}年</Tag>}
          </div>
        )}
      </Card>

      {pagedData.length > 0 ? (
        <>
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {pagedData.map(a => <ArchiveCard key={a.metadata.id} archive={a} />)}
            </div>
          ) : (
            <div className="space-y-3">
              {pagedData.map(a => <ArchiveCard key={a.metadata.id} archive={a} viewMode="list" />)}
            </div>
          )}
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      ) : (
        <EmptyState
          icon="Search"
          title="未找到匹配的档案"
          description="尝试调整搜索关键词或筛选条件，或者清除所有筛选重新浏览"
          action={<Button onClick={clearFilters}>清除筛选</Button>}
        />
      )}
    </div>
  )
}
