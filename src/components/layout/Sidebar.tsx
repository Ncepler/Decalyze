'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { getClusterById, getAreasByCluster } from '@/lib/data';
import { Home, BookOpen, Bookmark, User, Trophy, Menu, X, BookMarked } from 'lucide-react';

export function Sidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const cluster = user ? getClusterById(user.clusterId) : null;
  const areas = user ? getAreasByCluster(user.clusterId) : [];

  const navItems = [
    { href: '/dashboard', icon: Home, label: 'Dashboard' },
    { href: '/saved', icon: Bookmark, label: 'Saved Articles' },
    { href: '/profile', icon: User, label: 'Profile' },
    { href: '/leaderboard', icon: Trophy, label: 'Leaderboard', disabled: true },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-[#F1EDE6]">
        <Link href="/dashboard" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
          <span className="text-2xl">🐬</span>
          <span className="font-bold text-[#005099] text-lg">Decalyze</span>
        </Link>
      </div>

      {/* Cluster Label */}
      {cluster && (
        <div className="px-6 py-4 border-b border-[#F1EDE6]">
          <p className="text-xs font-semibold text-[#9AA1AF] uppercase tracking-wide mb-1">Browsing</p>
          <p className="text-sm font-semibold text-[#1A1A2E]">{cluster.emoji} {cluster.name} Cluster</p>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        {/* Main nav */}
        <div className="space-y-1 mb-6">
          {navItems.map(({ href, icon: Icon, label, disabled }) => (
            <Link
              key={href}
              href={disabled ? '#' : href}
              onClick={() => !disabled && setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors
                ${disabled ? 'opacity-40 cursor-not-allowed' : ''}
                ${isActive(href) && !disabled
                  ? 'bg-[#C2E0FF] text-[#005099] border-l-4 border-[#0072ce]'
                  : 'text-[#5A6275] hover:bg-[#F1EDE6] hover:text-[#1A1A2E]'
                }`}
            >
              <Icon size={18} />
              {label}
              {disabled && <span className="ml-auto text-xs">Soon</span>}
            </Link>
          ))}
        </div>

        {/* Instructional Areas */}
        {areas.length > 0 && (
          <div>
            <p className="px-3 text-xs font-semibold text-[#9AA1AF] uppercase tracking-wide mb-2">My Areas</p>
            <div className="space-y-1">
              {areas.map(area => (
                <Link
                  key={area.id}
                  href={`/area/${area.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors
                    ${isActive(`/area/${area.id}`)
                      ? 'bg-[#C2E0FF] text-[#005099] font-semibold border-l-4 border-[#0072ce]'
                      : 'text-[#5A6275] hover:bg-[#F1EDE6] hover:text-[#1A1A2E] font-medium'
                    }`}
                >
                  <BookMarked size={16} />
                  <span className="truncate">{area.name}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Logout */}
      <div className="px-6 py-4 border-t border-[#F1EDE6]">
        <button
          onClick={() => { logout(); setMobileOpen(false); }}
          className="w-full text-left text-sm text-[#9AA1AF] hover:text-[#E05252] font-medium transition-colors"
        >
          Sign out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-xl shadow-md"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/30 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <div className={`lg:hidden fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-xl transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <SidebarContent />
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white h-screen sticky top-0 border-r border-[#F1EDE6] shrink-0">
        <SidebarContent />
      </aside>
    </>
  );
}
