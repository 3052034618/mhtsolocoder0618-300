import {
  Image, FileText, Map, Users, Newspaper, Package,
  Search, Home, Clock, MapPin, Tags, User, Upload,
  ShieldCheck, LayoutDashboard, BookOpen, MessageSquare,
  Link2, Sparkles, ChevronRight, ChevronLeft,
  Filter, X, Plus, Eye, Download, Edit, Trash2,
  Calendar, Globe, FileUp, Check, AlertCircle,
  Menu, Settings, LogOut, Bell, Archive,
  Play, Pause, ZoomIn, ZoomOut, RotateCcw,
  ArrowUpDown, Star, Bookmark, Share2, ThumbsUp,
} from 'lucide-react'
import type { ComponentType } from 'react'
import { cn } from '@/lib/utils'

const icons: Record<string, ComponentType<any>> = {
  Image, FileText, Map, Users, Newspaper, Package,
  Search, Home, Clock, MapPin, Tags, User, Upload,
  ShieldCheck, LayoutDashboard, BookOpen, MessageSquare,
  Link2, Sparkles, ChevronRight, ChevronLeft,
  Filter, X, Plus, Eye, Download, Edit, Trash2,
  Calendar, Globe, FileUp, Check, AlertCircle,
  Menu, Settings, LogOut, Bell, Archive,
  Play, Pause, ZoomIn, ZoomOut, RotateCcw,
  ArrowUpDown, Star, Bookmark, Share2, ThumbsUp,
}

interface IconProps {
  name: string
  className?: string
  size?: number
  style?: React.CSSProperties
}

export function Icon({ name, className, size, style }: IconProps) {
  const Comp = icons[name]
  if (!Comp) return null
  return <Comp className={cn(className)} size={size} style={style} />
}

export function Badge({ children, className, color }: { children: React.ReactNode; className?: string; color?: string }) {
  return (
    <span className={cn('badge', color || 'bg-parchment-200 text-ink-700', className)}>
      {children}
    </span>
  )
}

export function Tag({ children, className, onClick, removable, onRemove, style }: {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  removable?: boolean
  onRemove?: () => void
  style?: React.CSSProperties
}) {
  return (
    <span className={cn('tag', onClick && 'cursor-pointer hover:bg-parchment-300', className)} onClick={onClick} style={style}>
      {children}
      {removable && (
        <button className="ml-1.5 hover:text-vermilion-600" onClick={(e) => { e.stopPropagation(); onRemove?.() }}>
          <Icon name="X" size={12} />
        </button>
      )}
    </span>
  )
}

export function Button({
  children, variant = 'primary', size = 'md', className, disabled, onClick, type = 'button',
}: {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  disabled?: boolean
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
}) {
  const base = 'inline-flex items-center justify-center font-medium rounded-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed gap-2'
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  }
  const variants = {
    primary: 'bg-vermilion-600 text-white hover:bg-vermilion-700 shadow-sm',
    secondary: 'bg-parchment-200 text-ink-800 hover:bg-parchment-300 border border-parchment-400',
    ghost: 'text-ink-700 hover:bg-parchment-200',
    danger: 'bg-red-600 text-white hover:bg-red-700 shadow-sm',
  }
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={cn(base, sizes[size], variants[variant], className)}>
      {children}
    </button>
  )
}

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn('input', className)} {...props} />
}

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn('input min-h-[100px] resize-y', className)} {...props} />
}

export function Select({ className, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn('input appearance-none bg-white', className)} {...props}>
      {children}
    </select>
  )
}

export function Label({ children, className, htmlFor }: { children: React.ReactNode; className?: string; htmlFor?: string }) {
  return <label htmlFor={htmlFor} className={cn('label', className)}>{children}</label>
}

export function Card({ children, className, onClick, style }: { children: React.ReactNode; className?: string; onClick?: () => void; style?: React.CSSProperties }) {
  return (
    <div onClick={onClick} style={style} className={cn(onClick ? 'card-hover' : 'card', className)}>
      {children}
    </div>
  )
}

export function Modal({ open, onClose, title, children, size = 'md' }: {
  open: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
}) {
  if (!open) return null
  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className={cn('w-full bg-parchment-50 rounded-lg shadow-2xl max-h-[90vh] overflow-hidden flex flex-col', sizes[size])}
        onClick={e => e.stopPropagation()}
      >
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-parchment-300 bg-paper-texture">
            <h3 className="text-lg font-semibold text-ink-900 font-serif">{title}</h3>
            <button className="p-1 rounded hover:bg-parchment-200 text-ink-600" onClick={onClose}>
              <Icon name="X" size={20} />
            </button>
          </div>
        )}
        <div className="overflow-y-auto flex-1 p-6">{children}</div>
      </div>
    </div>
  )
}

export function EmptyState({ icon = 'Archive', title, description, action }: {
  icon?: string
  title: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 rounded-full bg-parchment-200 flex items-center justify-center mb-4">
        <Icon name={icon} size={32} className="text-ink-500" />
      </div>
      <h3 className="text-lg font-semibold text-ink-900 mb-2">{title}</h3>
      {description && <p className="text-ink-500 max-w-md mb-4">{description}</p>}
      {action}
    </div>
  )
}

export function StatCard({ icon, label, value, trend, color, description }: {
  icon: string
  label: string
  value: string | number
  trend?: string
  color?: string
  description?: string
}) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-ink-500 mb-1">{label}</p>
          <p className="text-2xl font-bold text-ink-900 font-serif">{value}</p>
          {trend && <p className="text-xs text-green-600 mt-1">{trend}</p>}
          {description && <p className="text-xs text-ink-400 mt-1">{description}</p>}
        </div>
        <div className={cn('w-12 h-12 rounded-lg flex items-center justify-center', color || 'bg-parchment-200')}>
          <Icon name={icon} size={24} className="text-ink-700" />
        </div>
      </div>
    </Card>
  )
}

export function ProgressBar({ value, max = 100, className }: { value: number; max?: number; className?: string }) {
  const pct = Math.min(100, (value / max) * 100)
  return (
    <div className={cn('w-full h-2 bg-parchment-200 rounded-full overflow-hidden', className)}>
      <div className="h-full bg-vermilion-500 rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
    </div>
  )
}

export function Divider({ className }: { className?: string }) {
  return <div className={cn('divider', className)} />
}

export function Avatar({ name, size = 'md', className }: { name: string; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-14 h-14 text-lg' }
  const initial = name.charAt(0)
  const colors = ['bg-vermilion-500', 'bg-amber-600', 'bg-green-600', 'bg-blue-600', 'bg-purple-600', 'bg-cyan-600']
  const colorIdx = name.charCodeAt(0) % colors.length
  return (
    <div className={cn('rounded-full flex items-center justify-center font-semibold text-white', sizes[size], colors[colorIdx], className)}>
      {initial}
    </div>
  )
}

export function Tooltip({ children, text }: { children: React.ReactNode; text: string }) {
  return (
    <div className="group relative inline-flex">
      {children}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs bg-ink-900 text-white rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
        {text}
      </div>
    </div>
  )
}

export function Pagination({ currentPage, totalPages, onPageChange }: {
  currentPage: number
  totalPages: number
  onPageChange: (p: number) => void
}) {
  if (totalPages <= 1) return null
  const pages = Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
    let p = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i
    return p
  }).filter(p => p <= totalPages)
  return (
    <div className="flex items-center justify-center gap-1 mt-6">
      <button
        className="px-3 py-1.5 rounded border border-parchment-300 bg-white text-sm disabled:opacity-50"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <Icon name="ChevronLeft" size={16} />
      </button>
      {pages.map(p => (
        <button
          key={p}
          className={cn('px-3 py-1.5 rounded text-sm border transition-colors',
            p === currentPage ? 'bg-vermilion-600 text-white border-vermilion-600' : 'bg-white border-parchment-300 hover:bg-parchment-100')}
          onClick={() => onPageChange(p)}
        >
          {p}
        </button>
      ))}
      <button
        className="px-3 py-1.5 rounded border border-parchment-300 bg-white text-sm disabled:opacity-50"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <Icon name="ChevronRight" size={16} />
      </button>
    </div>
  )
}
