import { NavLink } from 'react-router-dom'
import { Icon } from './ui'
import { cn } from '@/lib/utils'
import { useApp } from '@/context/AppContext'

const navItems = [
  { path: '/', label: '工作台', icon: 'LayoutDashboard' },
  { path: '/archives', label: '档案库', icon: 'Archive' },
  { path: '/upload', label: '档案上传', icon: 'Upload' },
  { path: '/timeline', label: '时间轴', icon: 'Clock' },
  { path: '/geography', label: '地域浏览', icon: 'MapPin' },
  { path: '/themes', label: '主题分类', icon: 'Tags' },
  { path: '/exhibitions', label: '数字展览', icon: 'Sparkles' },
  { path: '/requests', label: '查阅审核', icon: 'ShieldCheck' },
  { path: '/people', label: '人物档案', icon: 'Users' },
]

export function Sidebar({ collapsed }: { collapsed: boolean }) {
  const { currentUser } = useApp()
  const canSeeAdmin = currentUser.role === 'admin' || currentUser.role === 'staff'

  return (
    <aside className={cn(
      'h-full bg-ink-900 text-ink-100 flex flex-col transition-all duration-300',
      collapsed ? 'w-16' : 'w-64'
    )}>
      <div className={cn('flex items-center h-16 px-4 border-b border-ink-800', collapsed && 'justify-center px-2')}>
        <div className="w-9 h-9 rounded-lg bg-vermilion-600 flex items-center justify-center flex-shrink-0">
          <span className="font-serif text-lg font-bold">典</span>
        </div>
        {!collapsed && (
          <div className="ml-3 overflow-hidden">
            <h1 className="font-serif font-bold text-base whitespace-nowrap">地方历史档案</h1>
            <p className="text-xs text-ink-400 whitespace-nowrap">数字化管理平台</p>
          </div>
        )}
      </div>

      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1 px-2">
          {navItems.map(item => {
            if (!canSeeAdmin && ['/upload', '/requests'].includes(item.path)) return null
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) => cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200',
                    isActive
                      ? 'bg-vermilion-600 text-white shadow-lg'
                      : 'text-ink-300 hover:bg-ink-800 hover:text-white',
                    collapsed && 'justify-center px-2'
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon name={item.icon} size={20} className="flex-shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </NavLink>
              </li>
            )
          })}
        </ul>

        {!collapsed && (
          <div className="mt-6 mx-3 p-3 rounded-lg bg-ink-800/50">
            <p className="text-xs text-ink-400 mb-2">快捷入口</p>
            <div className="flex items-center gap-2 text-xs text-ink-300 hover:text-white cursor-pointer">
              <Icon name="BookOpen" size={14} />
              <span>使用帮助</span>
            </div>
          </div>
        )}
      </nav>

      <div className={cn('border-t border-ink-800 p-3', collapsed && 'p-2')}>
        <div className={cn('flex items-center', collapsed ? 'justify-center' : 'gap-3')}>
          <div className="w-9 h-9 rounded-full bg-vermilion-500 flex items-center justify-center text-white font-semibold">
            {currentUser.displayName.charAt(0)}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{currentUser.displayName}</p>
              <p className="text-xs text-ink-400 truncate">
                {currentUser.role === 'admin' ? '系统管理员' : currentUser.role === 'staff' ? '档案管理员' : currentUser.role === 'researcher' ? '研究员' : '公众用户'}
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}
