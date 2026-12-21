
import React from 'react'
import { Search, Bell, Menu, LogOut, ShieldCheck } from 'lucide-react'

const Header = ({ onMenuClick }) => {
  return (
    <header className="w-full px-4 md:px-6 pt-4 pb-2 sticky top-0 z-30 bg-[#0B0B0D]/90 backdrop-blur-md">
      <div className="h-[68px] w-full rounded-full bg-[#0F0F12] border border-[#C6A15B]/50 px-5 md:px-7 flex items-center justify-between gap-4 shadow-[0_8px_30px_rgba(0,0,0,0.45)]">

        {/* Left: Mobile Menu + Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-full text-[#C6A15B] hover:bg-[#C6A15B]/10 transition"
            aria-label="Toggle Menu"
          >
            <Menu size={20} />
          </button>

          <div className="flex items-center gap-2.5">
            <img
              src="/logoimg.jpeg"
              alt="VoRa Logo"
              className="w-9 h-9 rounded-full object-cover border border-[#C6A15B]/40"
            />

            <div className="leading-tight">
              <span className="font-serif text-xl tracking-wide text-[#C6A15B]">
                VoRa
              </span>

              <span className="ml-2 hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] uppercase tracking-widest rounded-full bg-[#C6A15B]/15 text-[#C6A15B] border border-[#C6A15B]/30">
                <ShieldCheck size={11} />
                Admin
              </span>
            </div>
          </div>
        </div>

        {/* Center: Search Bar */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search orders, products, customers..."
              className="w-full h-10 pl-4 pr-10 rounded-full bg-[#0B0B0D] border border-white/15 focus:border-[#C6A15B]/70 text-sm text-white placeholder:text-gray-400 outline-none transition"
            />

            <Search
              size={16}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-300"
            />
          </div>
        </div>

        {/* Right: Notifications, Profile, Logout */}
        <div className="flex items-center gap-2 sm:gap-3">

          <button
            className="relative p-2.5 rounded-full text-gray-200 hover:text-[#C6A15B] hover:bg-white/5 transition"
            title="Notifications"
          >
            <Bell size={19} />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#C6A15B]" />
          </button>

          <div className="hidden sm:block h-6 w-[1px] bg-white/15" />

          <div className="hidden sm:flex items-center gap-2.5 pl-1">
            <div className="w-8 h-8 rounded-full bg-[#C6A15B]/20 border border-[#C6A15B]/50 flex items-center justify-center text-[#C6A15B] text-xs font-semibold">
              SA
            </div>

            <div className="leading-none">
              <p className="text-xs font-medium text-white">Shanza</p>
              <p className="text-[10px] text-gray-400 mt-0.5">Super Admin</p>
            </div>
          </div>

          <button
            className="p-2.5 rounded-full text-gray-300 hover:text-red-400 hover:bg-red-500/10 transition"
            title="Logout"
          >
            <LogOut size={18} />
          </button>

        </div>
      </div>
    </header>
  )
}

export default Header
