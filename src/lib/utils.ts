import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatYear(year: number, precision: 'exact' | 'approximate' | 'range', yearEnd?: number): string {
  if (precision === 'approximate') return `约${year}年`
  if (precision === 'range' && yearEnd) return `${year}年—${yearEnd}年`
  return `${year}年`
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  return `${(bytes / 1024 / 1024 / 1024).toFixed(1)} GB`
}

export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
}

export function formatDateTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '…'
}

export function getDynasty(year: number): string {
  if (year < 221) return '先秦'
  if (year < 220) return '秦汉'
  if (year < 589) return '魏晋南北朝'
  if (year < 907) return '隋唐'
  if (year < 960) return '五代十国'
  if (year < 1279) return '宋元'
  if (year < 1368) return '元'
  if (year < 1644) return '明'
  if (year < 1912) return '清'
  if (year < 1949) return '民国'
  return '中华人民共和国'
}

export function getTypeLabel(type: string): string {
  const map: Record<string, string> = {
    photo: '照片',
    document: '文献',
    map: '地图',
    genealogy: '族谱',
    newspaper: '报刊',
    artifact: '器物',
  }
  return map[type] || type
}

export function getTypeIcon(type: string): string {
  const map: Record<string, string> = {
    photo: 'Image',
    document: 'FileText',
    map: 'Map',
    genealogy: 'Users',
    newspaper: 'Newspaper',
    artifact: 'Package',
  }
  return map[type] || 'File'
}

export function getAccessLevelLabel(level: string): string {
  const map: Record<string, string> = {
    public: '公开',
    registered: '注册用户',
    researcher: '研究者',
    staff: '工作人员',
    sensitive: '敏感档案',
  }
  return map[level] || level
}

export function getAccessLevelColor(level: string): string {
  const map: Record<string, string> = {
    public: 'bg-green-100 text-green-800',
    registered: 'bg-blue-100 text-blue-800',
    researcher: 'bg-purple-100 text-purple-800',
    staff: 'bg-amber-100 text-amber-800',
    sensitive: 'bg-red-100 text-red-800',
  }
  return map[level] || 'bg-gray-100 text-gray-800'
}

export function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).substr(2, 9)}`
}
