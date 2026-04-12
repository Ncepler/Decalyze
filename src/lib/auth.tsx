'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import type { Id } from '../../convex/_generated/dataModel';
import { getClusterByEvent } from './data';
import type { User } from '@/types';

// Only the session ID is kept in localStorage — no user data
const SESSION_KEY = 'decalyze_session';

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

// Separate hook so conditional skip works cleanly
function useConvexUser(sessionId: string | null, sessionLoaded: boolean) {
  return useQuery(
    api.users.getById,
    sessionLoaded && sessionId ? { id: sessionId as Id<'users'> } : 'skip'
  );
}

type ConvexUserDoc = NonNullable<ReturnType<typeof useConvexUser>>;

// Shape the Convex document into our app's User type
function shapeUser(doc: ConvexUserDoc): User {
  return {
    id: doc.id as string,
    firstName: doc.firstName,
    email: doc.email,
    state: doc.state,
    yearsInDeca: doc.yearsInDeca,
    howHeardAboutUs: doc.howHeardAboutUs,
    selectedEventId: doc.selectedEventId,
    clusterId: doc.clusterId,
    nextCompetitionDate: doc.nextCompetitionDate ?? null,
    savedArticleIds: doc.savedArticleIds,
    readArticleIds: doc.readArticleIds,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
    subscriptionTier: doc.subscriptionTier,
    emailNotifications: doc.emailNotifications,
    pushNotifications: doc.pushNotifications,
    profileSetupComplete: doc.profileSetupComplete ?? true,
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [sessionLoaded, setSessionLoaded] = useState(false);

  const convexUser = useConvexUser(sessionId, sessionLoaded);

  const loginMutation = useMutation(api.users.login);
  const signupMutation = useMutation(api.users.signup);
  const updateUserMutation = useMutation(api.users.updateUser);
  const saveArticleMutation = useMutation(api.users.saveArticle);
  const unsaveArticleMutation = useMutation(api.users.unsaveArticle);
  const markArticleReadMutation = useMutation(api.users.markArticleRead);

  useEffect(() => {
    const stored = localStorage.getItem(SESSION_KEY);
    setSessionId(stored);
    setSessionLoaded(true);
  }, []);

  const isLoading = !sessionLoaded || (!!sessionId && convexUser === undefined);
  const user = convexUser ? shapeUser(convexUser) : null;

  function setSession(id: string) {
    localStorage.setItem(SESSION_KEY, id);
    setSessionId(id);
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
    setSessionId(null);
  }

  async function login(email: string, password: string) {
    const res = await loginMutation({ email, password });
    if (res.success) {
      setSession(res.userId as string);
      return { success: true };
    }
    return { success: false, error: res.error };
  }

  async function signup(data: Partial<User> & { password: string }) {
    const cluster = data.selectedEventId ? getClusterByEvent(data.selectedEventId) : null;
    const res = await signupMutation({
      firstName: data.firstName || '',
      email: data.email || '',
      password: data.password,
      selectedEventId: data.selectedEventId || 'event-pmk',
      clusterId: cluster?.id || 'cluster-marketing',
      state: data.state || '',
      yearsInDeca: data.yearsInDeca || 1,
      howHeardAboutUs: data.howHeardAboutUs || 'other',
      nextCompetitionDate: data.nextCompetitionDate ?? undefined,
    });
    if (res.success) {
      setSession(res.userId as string);
      return { success: true };
    }
    return { success: false, error: res.error };
  }

  function logout() {
    clearSession();
  }

  function updateUser(updates: Partial<User>) {
    if (!user) return;
    let clusterId = user.clusterId;
    if (updates.selectedEventId && updates.selectedEventId !== user.selectedEventId) {
      const cluster = getClusterByEvent(updates.selectedEventId);
      if (cluster) clusterId = cluster.id;
    }
    updateUserMutation({
      id: user.id as Id<'users'>,
      firstName: updates.firstName,
      email: updates.email,
      state: updates.state,
      yearsInDeca: updates.yearsInDeca,
      selectedEventId: updates.selectedEventId,
      clusterId,
      nextCompetitionDate: updates.nextCompetitionDate ?? undefined,
      emailNotifications: updates.emailNotifications,
      pushNotifications: updates.pushNotifications,
    });
  }

  function saveArticle(articleId: string) {
    if (!user) return;
    saveArticleMutation({ id: user.id as Id<'users'>, articleId });
  }

  function unsaveArticle(articleId: string) {
    if (!user) return;
    unsaveArticleMutation({ id: user.id as Id<'users'>, articleId });
  }

  function markArticleRead(articleId: string) {
    if (!user) return;
    markArticleReadMutation({ id: user.id as Id<'users'>, articleId });
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        signup,
        logout,
        updateUser,
        saveArticle,
        unsaveArticle,
        markArticleRead,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
