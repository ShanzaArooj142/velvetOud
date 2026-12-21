import React from 'react'
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Tags, Layers, Watch, Gift, Warehouse, ShoppingBag, Users, Star, Settings, Store } from 'lucide-react'

const Sidebar = () => {
  const menuItems = [
    { name: 'Dashboard Overview', path: '/', icon: LayoutDashboard, end: true },
    { name: 'Categories', path: '/categories', icon: Tags },
    { name: 'Subcategories', path: '/subcategories', icon: Layers },
    { name: 'Product Catalog', path: '/products', icon: Watch },
    { name: 'Deals & Bundles', path: '/deals', icon: Gift },
    { name: 'Inventory & Stock', path: '/inventory', icon: Warehouse },
    { name: 'Store Orders', path: '/orders', icon: ShoppingBag },
    { name: 'Customers & Patrons', path: '/customers', icon: Users },
    { name: 'Customer Reviews', path: '/reviews', icon: Star },
    { name: 'Store Settings', path: '/settings', icon: Settings },
  ]

  return (
    <aside className="w-64 min-h-screen bg-[#0B0B0D] border-r border-white/[0.07] flex flex-col px-3.5 py-6 select-none">
      {/* Brand */}
      <div className="px-2.5 pb-6 mb-5 border-b border-white/[0.07]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full border border-[#C6A15B]/45 bg-[#C6A15B]/[0.07] flex items-center justify-center">
            <Store size={16} className="text-[#C6A15B]" />
          </div>
          <div className="leading-tight">
            <h2 className="font-serif text-base tracking-[0.18em] text-[#C6A15B]">
              VORA
            </h2>
            <p className="text-[9px] text-zinc-500 uppercase tracking-[0.22em] mt-0.5">
              Atelier Control
            </p>
          </div>
        </div>
      </div>

      {/* Section Label */}
      <p className="px-3 mb-2 text-[10px] font-medium text-zinc-500 uppercase tracking-[0.2em]">
        Workspace
      </p>

      {/* Nav Links */}
      <nav className="flex flex-col gap-0.5">
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] tracking-wide transition-colors duration-150 ${
                  isActive
                    ? 'text-[#F5E6C4] bg-gradient-to-r from-[#C6A15B]/15 via-[#C6A15B]/[0.05] to-transparent font-medium'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.03]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {/* Left Gold Hairline Indicator */}
                  <span
                    className={`absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-r-full transition-all ${
                      isActive ? 'bg-[#C6A15B]' : 'bg-transparent'
                    }`}
                  />

                  <Icon
                    size={16}
                    strokeWidth={1.75}
                    className={isActive ? 'text-[#C6A15B]' : 'text-zinc-500'}
                  />
                  <span className="truncate">{item.name}</span>
                </>
              )}
            </NavLink>
          )
        })}
      </nav>

      {/* Minimal Footer Status */}
      <div className="mt-auto pt-6 px-2.5">
        <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between text-[11px] text-zinc-500">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Store Live
          </span>
          <span className="tracking-widest text-zinc-600">2026</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar