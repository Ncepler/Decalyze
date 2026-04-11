'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Bell, Search, ChevronDown } from 'lucide-react';
import { kpis, articles } from '@/lib/data';

export function TopBar() {
  const { user } = useAuth();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const results = query.length > 1
    ? [
        ...kpis.filter(k =>
          k.clusterId === user?.clusterId &&
          k.statement.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 3).map(k => ({ type: 'kpi' as const, id: k.id, label: k.statement, href: `/kpi/${k.id}` })),
        ...articles.filter(a =>
          a.isActive &&
          a.clusterIds.includes(user?.clusterId || '') &&
          a.headline.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 3).map(a => ({ type: 'article' as const, id: a.id, label: a.headline, href: `/article/${a.id}` })),
      ]
    : [];

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#F1EDE6] px-6 py-3 flex items-center gap-4">
      {/* Logo (mobile) */}
      <Link href="/dashboard" className="lg:hidden flex items-center gap-2 ml-10">
        <span className="text-xl">🐬</span>
        <span className="font-bold text-[#005099]">Decalyze</span>
      </Link>

      {/* Search */}
      <div className="relative flex-1 max-w-xl">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9AA1AF]" />
        <input
          type="text"
          placeholder="Search KPIs and articles..."
          value={query}
          onChange={e => { setQuery(e.target.value); setShowResults(true); }}
          onBlur={() => setTimeout(() => setShowResults(false), 150)}
          onFocus={() => setShowResults(true)}
          className="w-full pl-9 pr-4 py-2 bg-[#F8F5F0] border border-[#C8BFB5] rounded-full text-sm focus:outline-none focus:border-[#0072ce] transition-colors"
        />
        {showResults && results.length > 0 && (
          <div className="absolute top-full mt-2 left-0 right-0 bg-white rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.12)] border border-[#F1EDE6] overflow-hidden z-50">
            {results.map(r => (
              <button
                key={r.id}
                className="w-full text-left px-4 py-3 hover:bg-[#F8F5F0] transition-colors border-b border-[#F1EDE6] last:border-0"
                onMouseDown={() => { router.push(r.href); setQuery(''); setShowResults(false); }}
              >
                <span className="text-xs font-semibold text-[#9AA1AF] uppercase mr-2">{r.type}</span>
                <span className="text-sm text-[#1A1A2E]">{r.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-3 ml-auto">
        {/* Notification bell */}
        <button className="p-2 hover:bg-[#F1EDE6] rounded-full transition-colors">
          <Bell size={18} className="text-[#5A6275]" />
        </button>

        {/* User menu */}
        <div className="relative">
          <button
            className="flex items-center gap-2 p-1.5 hover:bg-[#F1EDE6] rounded-full transition-colors"
            onClick={() => setShowUserMenu(!showUserMenu)}
          >
            <div className="w-8 h-8 rounded-full bg-[#0072ce] flex items-center justify-center text-white text-sm font-bold">
              {user?.firstName?.[0]?.toUpperCase() || '?'}
            </div>
            <ChevronDown size={14} className="text-[#9AA1AF]" />
          </button>
          {showUserMenu && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.12)] border border-[#F1EDE6] overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-[#F1EDE6]">
                <p className="text-sm font-semibold text-[#1A1A2E]">{user?.firstName}</p>
                <p className="text-xs text-[#9AA1AF] truncate">{user?.email}</p>
              </div>
              <Link
                href="/profile"
                onClick={() => setShowUserMenu(false)}
                className="block px-4 py-2.5 text-sm text-[#5A6275] hover:bg-[#F8F5F0] transition-colors"
              >
                Profile Settings
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
