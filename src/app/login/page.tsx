'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await login(email, password);
    if (res.success) {
      router.push('/dashboard');
    } else {
      setError(res.error || 'Login failed.');
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F8F5F0] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="text-3xl">🐬</span>
            <span className="font-bold text-[#005099] text-2xl">Decalyze</span>
          </Link>
          <h1 className="text-2xl font-bold text-[#1A1A2E] mt-6 mb-2">Welcome back!</h1>
          <p className="text-[#5A6275] text-sm">Ready to prep for your next roleplay?</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-[0_2px_12px_rgba(0,114,206,0.08)]">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@school.edu"
              required
            />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            {error && (
              <p className="text-sm text-[#E05252] bg-red-50 rounded-xl px-4 py-3">{error}</p>
            )}
            <Button type="submit" className="w-full" loading={loading}>
              Log In
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-[#5A6275] mt-6">
          {"Don't have an account? "}
          <Link href="/signup" className="text-[#0072ce] font-semibold hover:text-[#005099]">
            Sign up free
          </Link>
        </p>
      </div>
    </div>
  );
}
