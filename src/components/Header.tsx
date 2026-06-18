import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Icon, Button } from './ui'
import { useApp } from '@/context/AppContext'
import { cn } from '@/lib/utils'

export function Header({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const navigate = useNavigate()
  const { searchKeyword, setSearchKeyword, accessRequests } = useApp()
  const [focused, setFocused] = useState(false)
  const pendingRequests = accessRequests.filter(r => r.status === 'pending').length

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchKeyword.trim()) {
      navigate(`/archives?q=${encodeURIComponent(searchKeyword.trim())}`)
    } else {
      navigate('/archives')
    }
  }

  return (
    <header className="h-16 bg-white border-b border-parchment-300 flex items-center px-4 gap-4 bg-paper-texture">
      <button
        className="p-2 rounded-lg hover:bg-parchment-200 text-ink-600 lg:hidden"
        onClick={onToggle}
      >
        <Icon name="Menu" size={20} />
      </button>
      <button
        className="hidden lg:block p-2 rounded-lg hover:bg-parchment-200 text-ink-600"
        onClick={onToggle}
      >
        <Icon name={collapsed ? 'ChevronRight' : 'ChevronLeft'} size={20} />
      </button>

      <form onSubmit={handleSearch} className={cn(
        'relative flex-1 max-w-2xl transition-all duration-200',
        focused && 'scale-[1.01]'
      )}>
        <Icon name="Search" size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
        <input
          type="text"
          value={searchKeyword}
          onChange={e => setSearchKeyword(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="全文检索档案、人物、地名、主题…支持OCR文字搜索"
          className="w-full pl-10 pr-20 py-2.5 bg-parchment-100 border border-parchment-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-vermilion-500 focus:border-transparent focus:bg-white transition-all"
        />
        <Button type="submit" size="sm" className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1.5">
          检索
        </Button>
      </form>

      <div className="flex items-center gap-2 ml-auto">
        <button
          className="relative p-2 rounded-lg hover:bg-parchment-200 text-ink-600"
          onClick={() => navigate('/requests')}
        >
          <Icon name="Bell" size={20} />
          {pendingRequests > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-vermilion-600 text-white text-[10px] font-bold flex items-center justify-center">
              {pendingRequests}
            </span>
          )}
        </button>
        <button className="p-2 rounded-lg hover:bg-parchment-200 text-ink-600">
          <Icon name="Settings" size={20} />
        </button>
      </div>
    </header>
  )
}
