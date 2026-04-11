'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { clusters, decaEvents, US_STATES } from '@/lib/data';
import { AppLayout } from '@/components/layout/AppLayout';
import { AuthGuard } from '@/components/layout/AuthGuard';
import { Input, Select } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Check } from 'lucide-react';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    firstName: user?.firstName || '',
    email: user?.email || '',
    state: user?.state || '',
    yearsInDeca: String(user?.yearsInDeca || 1),
    selectedEventId: user?.selectedEventId || '',
    nextCompetitionDate: user?.nextCompetitionDate || '',
    emailNotifications: user?.emailNotifications ?? true,
    pushNotifications: user?.pushNotifications ?? false,
  });

  if (!user) return null;

  const update = (key: string, val: string | boolean) => setForm(f => ({ ...f, [key]: val }));

  const stateOptions = [
    { value: '', label: 'Select state...' },
    ...US_STATES.map(s => ({ value: s, label: s })),
  ];

  const eventOptions = clusters.flatMap(cluster => [
    { value: `__header_${cluster.id}`, label: `── ${cluster.emoji} ${cluster.name} ──` },
    ...decaEvents
      .filter(e => e.clusterId === cluster.id)
      .map(e => ({ value: e.id, label: `${e.abbreviation} — ${e.name}` })),
  ]);

  const howHeardLabels: Record<string, string> = {
    word_of_mouth: 'Word of mouth',
    instagram: 'Instagram',
    chapter: 'My DECA chapter',
    google: 'Google',
    other: 'Other',
  };

  function handleSave() {
    updateUser({
      firstName: form.firstName,
      email: form.email,
      state: form.state,
      yearsInDeca: parseInt(form.yearsInDeca),
      selectedEventId: form.selectedEventId,
      nextCompetitionDate: form.nextCompetitionDate || null,
      emailNotifications: form.emailNotifications,
      pushNotifications: form.pushNotifications,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  // Reading stats
  const totalRead = user.readArticleIds.length;
  const totalSaved = user.savedArticleIds.length;

  return (
    <AuthGuard>
      <AppLayout>
        <div className="max-w-2xl mx-auto space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-[#1A1A2E] mb-1">Profile</h1>
            <p className="text-[#5A6275]">Manage your account and competition settings.</p>
          </div>

          {/* Account info */}
          <div className="bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,114,206,0.08)]">
            <h2 className="font-bold text-[#1A1A2E] text-lg mb-4">Account Info</h2>
            <div className="space-y-4">
              <Input
                label="First name"
                value={form.firstName}
                onChange={e => update('firstName', e.target.value)}
              />
              <Input
                label="Email"
                type="email"
                value={form.email}
                onChange={e => update('email', e.target.value)}
              />
              <Select
                label="State"
                value={form.state}
                onChange={e => update('state', e.target.value)}
                options={stateOptions}
              />
              <div>
                <p className="text-sm font-semibold text-[#5A6275] mb-2">Years in DECA</p>
                <div className="flex gap-3">
                  {['1', '2', '3', '4'].map(y => (
                    <button
                      key={y}
                      onClick={() => update('yearsInDeca', y)}
                      className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all ${
                        form.yearsInDeca === y
                          ? 'bg-[#0072ce] text-white'
                          : 'bg-[#F8F5F0] text-[#5A6275] hover:bg-[#F1EDE6]'
                      }`}
                    >
                      {y === '4' ? '4+' : y}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* DECA event */}
          <div className="bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,114,206,0.08)]">
            <h2 className="font-bold text-[#1A1A2E] text-lg mb-1">DECA Event & Competition</h2>
            <p className="text-xs text-[#9AA1AF] mb-4">Changing your event updates your cluster and all your content.</p>
            <div className="space-y-4">
              <Select
                label="DECA event"
                value={form.selectedEventId}
                onChange={e => update('selectedEventId', e.target.value)}
                options={[{ value: '', label: 'Select event...' }, ...eventOptions]}
              />
              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-[#5A6275]">Next competition date</label>
                <input
                  type="date"
                  value={form.nextCompetitionDate}
                  onChange={e => update('nextCompetitionDate', e.target.value)}
                  className="w-full bg-[#F8F5F0] border border-[#C8BFB5] rounded-xl px-4 py-3 text-[#1A1A2E] focus:outline-none focus:border-[#0072ce] transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Reading stats */}
          <div className="bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,114,206,0.08)]">
            <h2 className="font-bold text-[#1A1A2E] text-lg mb-4">Reading Stats</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#F8F5F0] rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-[#0072ce]">{totalRead}</p>
                <p className="text-sm text-[#5A6275] mt-1">Articles Read</p>
              </div>
              <div className="bg-[#F8F5F0] rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-[#0072ce]">{totalSaved}</p>
                <p className="text-sm text-[#5A6275] mt-1">Articles Saved</p>
              </div>
            </div>
            {totalRead === 0 && (
              <p className="text-xs text-[#9AA1AF] text-center mt-4">
                {"Start reading articles to track your progress 🐬"}
              </p>
            )}
          </div>

          {/* How heard (read-only) */}
          <div className="bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,114,206,0.08)]">
            <h2 className="font-bold text-[#1A1A2E] text-lg mb-4">How You Found Us</h2>
            <div className="bg-[#F8F5F0] rounded-xl px-4 py-3 text-sm text-[#5A6275]">
              {howHeardLabels[user.howHeardAboutUs] || 'Not specified'}
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,114,206,0.08)]">
            <h2 className="font-bold text-[#1A1A2E] text-lg mb-4">Notification Preferences</h2>
            <div className="space-y-3">
              {[
                { key: 'emailNotifications', label: 'Email notifications', desc: 'Weekly articles and competition reminders' },
                { key: 'pushNotifications', label: 'Push notifications', desc: 'Coming soon in the mobile app' },
              ].map(({ key, label, desc }) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm text-[#1A1A2E]">{label}</p>
                    <p className="text-xs text-[#9AA1AF]">{desc}</p>
                  </div>
                  <button
                    onClick={() => update(key, !form[key as keyof typeof form])}
                    className={`w-12 h-6 rounded-full transition-colors relative ${
                      form[key as keyof typeof form] ? 'bg-[#0072ce]' : 'bg-[#C8BFB5]'
                    }`}
                  >
                    <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                      form[key as keyof typeof form] ? 'translate-x-6' : 'translate-x-0.5'
                    }`} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Save button */}
          <div className="flex items-center gap-4">
            <Button onClick={handleSave} className="flex-1">
              {saved ? (
                <><Check size={16} className="mr-2" /> Saved!</>
              ) : (
                'Save Changes'
              )}
            </Button>
          </div>
        </div>
      </AppLayout>
    </AuthGuard>
  );
}
