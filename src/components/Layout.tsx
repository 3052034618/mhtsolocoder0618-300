import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { AppProvider } from '@/context/AppContext'

export function Layout() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <AppProvider>
      <div className="h-screen flex bg-parchment-50 overflow-hidden">
        <div className="hidden lg:block">
          <Sidebar collapsed={collapsed} />
        </div>
        <div className="fixed inset-y-0 left-0 z-40 lg:hidden transition-transform duration-300" style={{ transform: collapsed ? 'translateX(-100%)' : 'translateX(0)' }}>
          <Sidebar collapsed={false} />
        </div>
        {!collapsed && (
          <div className="fixed inset-0 bg-ink-900/30 z-30 lg:hidden" onClick={() => setCollapsed(true)} />
        )}
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
          <main className="flex-1 overflow-y-auto bg-paper-texture">
            <Outlet />
          </main>
        </div>
      </div>
    </AppProvider>
  )
}
