'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User } from '@/types';
import { getClusterByEvent } from './data';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (data: Partial<User> & { password: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  saveArticle: (articleId: string) => void;
  unsaveArticle: (articleId: string) => void;
  markArticleRead: (articleId: string) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = 'decalyze_user';
const USERS_KEY = 'decalyze_users';

function createDefaultUser(data: Partial<User> & { password?: string }): User {
  const cluster = data.selectedEventId ? getClusterByEvent(data.selectedEventId) : null;
  return {
    id: `user-${Date.now()}`,
    firstName: data.firstName || '',
    email: data.email || '',
    state: data.state || '',
    yearsInDeca: data.yearsInDeca || 1,
    howHeardAboutUs: data.howHeardAboutUs || 'other',
    selectedEventId: data.selectedEventId || 'event-pmk',
    clusterId: cluster?.id || 'cluster-marketing',
    nextCompetitionDate: data.nextCompetitionDate || null,
    savedArticleIds: [],
    readArticleIds: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    subscriptionTier: 'free',
    emailNotifications: true,
    pushNotifications: false,
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  function persist(u: User) {
    setUser(u);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
  }

  async function login(email: string, password: string) {
    const stored = localStorage.getItem(USERS_KEY);
    const users: Array<{ user: User; password: string }> = stored ? JSON.parse(stored) : [];
    const found = users.find(u => u.user.email === email && u.password === password);
    if (found) {
      persist(found.user);
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password.' };
  }

  async function signup(data: Partial<User> & { password: string }) {
    const stored = localStorage.getItem(USERS_KEY);
    const users: Array<{ user: User; password: string }> = stored ? JSON.parse(stored) : [];
    if (users.find(u => u.user.email === data.email)) {
      return { success: false, error: 'An account with this email already exists.' };
    }
    const newUser = createDefaultUser(data);
    users.push({ user: newUser, password: data.password });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    persist(newUser);
    return { success: true };
  }

  function logout() {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  function updateUser(updates: Partial<User>) {
    if (!user) return;
    // If event changed, re-derive cluster
    let clusterId = user.clusterId;
    if (updates.selectedEventId && updates.selectedEventId !== user.selectedEventId) {
      const cluster = getClusterByEvent(updates.selectedEventId);
      if (cluster) clusterId = cluster.id;
    }
    const updated = { ...user, ...updates, clusterId, updatedAt: new Date().toISOString() };
    persist(updated);
    // Also update in users store
    const stored = localStorage.getItem(USERS_KEY);
    if (stored) {
      const users: Array<{ user: User; password: string }> = JSON.parse(stored);
      const idx = users.findIndex(u => u.user.id === updated.id);
      if (idx >= 0) users[idx].user = updated;
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
  }

  function saveArticle(articleId: string) {
    if (!user) return;
    if (user.savedArticleIds.includes(articleId)) return;
    updateUser({ savedArticleIds: [...user.savedArticleIds, articleId] });
  }

  function unsaveArticle(articleId: string) {
    if (!user) return;
    updateUser({ savedArticleIds: user.savedArticleIds.filter(id => id !== articleId) });
  }

  function markArticleRead(articleId: string) {
    if (!user) return;
    if (user.readArticleIds.includes(articleId)) return;
    updateUser({ readArticleIds: [...user.readArticleIds, articleId] });
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, updateUser, saveArticle, unsaveArticle, markArticleRead }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
