'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { FiHome, FiFolder, FiImage, FiMenu, FiChevronLeft, FiZap } from 'react-icons/fi'

type AppScreen = 'dashboard' | 'content-review' | 'graphics-studio'

interface SidebarProps {
  collapsed: boolean
  setCollapsed: (v: boolean) => void
  activeScreen: AppScreen
  setActiveScreen: (s: AppScreen) => void
  projectCount: number
}

const navItems = [
  { id: 'dashboard' as AppScreen, label: 'Dashboard', icon: FiHome },
  { id: 'content-review' as AppScreen, label: 'Projects', icon: FiFolder },
  { id: 'graphics-studio' as AppScreen, label: 'Assets Library', icon: FiImage },
]

export default function Sidebar({
  collapsed,
  setCollapsed,
  activeScreen,
  setActiveScreen,
  projectCount,
}: SidebarProps) {
  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-screen z-40 flex flex-col border-r transition-all duration-300 ease-in-out',
        collapsed ? 'w-16' : 'w-64'
      )}
      style={{
        background: 'hsl(30 38% 95%)',
        borderColor: 'hsl(30 35% 88%)',
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-4 border-b" style={{ borderColor: 'hsl(30 35% 88%)' }}>
        {!collapsed && (
          <div className="flex items-center gap-2 min-w-0">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: 'hsl(24 95% 53%)', color: 'hsl(30 40% 98%)' }}
            >
              <FiZap className="w-4 h-4" />
            </div>
            <span className="font-sans font-bold text-sm truncate" style={{ color: 'hsl(20 40% 10%)' }}>
              Marketing Command Center
            </span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg transition-colors hover:bg-black/5 flex-shrink-0"
          style={{ color: 'hsl(20 25% 45%)' }}
        >
          {collapsed ? <FiMenu className="w-4 h-4" /> : <FiChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-3 px-2 space-y-1">
        {navItems.map((item) => {
          const isActive = activeScreen === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActiveScreen(item.id)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                isActive
                  ? 'shadow-sm'
                  : 'hover:bg-black/5'
              )}
              style={
                isActive
                  ? { background: 'hsl(24 95% 53%)', color: 'hsl(30 40% 98%)' }
                  : { color: 'hsl(20 25% 45%)' }
              }
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
              {!collapsed && item.id === 'content-review' && projectCount > 0 && (
                <span
                  className="ml-auto text-xs rounded-full px-2 py-0.5 font-semibold"
                  style={{
                    background: isActive ? 'rgba(255,255,255,0.2)' : 'hsl(30 35% 92%)',
                    color: isActive ? 'hsl(30 40% 98%)' : 'hsl(20 25% 45%)',
                  }}
                >
                  {projectCount}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-3 border-t" style={{ borderColor: 'hsl(30 35% 88%)' }}>
          <div
            className="rounded-xl p-3 text-xs"
            style={{ background: 'hsl(30 35% 92%)', color: 'hsl(20 25% 45%)' }}
          >
            <p className="font-semibold mb-1" style={{ color: 'hsl(20 40% 10%)' }}>5 AI Agents</p>
            <p className="leading-relaxed">Research, SEO, Writing, Graphics &amp; Production Manager</p>
          </div>
        </div>
      )}
    </aside>
  )
}
