'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { clusters, decaEvents, US_STATES } from '@/lib/data';
import { AppLayout } from '@/components/layout/AppLayout';
import { AuthGuard } from '@/components/layout/AuthGuard';
import { Input, Select } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Check } from 'lucide-react';
import { differenceInDays, parseISO } from 'date-fns';

const ICDC_DATE = '2026-04-25';

function IcdcCountdown() {
  const days = differenceInDays(parseISO(ICDC_DATE), new Date());
  return (
    <div className="rounded-2xl p-5 bg-[#E8F4FF] shadow-[0_2px_12px_rgba(0,114,206,0.08)]">
      <p className="text-xs font-bold text-[#005099] uppercase tracking-wide mb-1">ICDC 2026</p>
      <p className="text-3xl font-bold text-[#1A1A2E]">
        {days < 0 ? 'Passed' : days === 0 ? 'Today!' : `${days}d`}
      </p>
      <p className="text-xs text-[#5A6275] mt-1">April 25, 2026 — International Career Development Conference</p>
    </div>
  );
}

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [saved, setSaved] = useState(false);
  const [editingAccount, setEditingAccount] = useState(false);

  const [eventForm, setEventForm] = useState({
    selectedEventId: user?.selectedEventId || '',
    nextCompetitionDate: user?.nextCompetitionDate || '',
  });

  const [accountForm, setAccountForm] = useState({
    firstName: user?.firstName || '',
    email: user?.email || '',
    state: user?.state || '',
  });

  const [notifForm, setNotifForm] = useState({
    emailNotifications: user?.emailNotifications ?? true,
    pushNotifications: user?.pushNotifications ?? false,
  });

  // Two-step event picker
  const [pickingCluster, setPickingCluster] = useState<string | null>(
    user?.clusterId || null
  );

  if (!user) return null;

  const stateOptions = [
    { value: '', label: 'Select state...' },
    ...US_STATES.map(s => ({ value: s, label: s })),
  ];

  const eventsForCluster = pickingCluster
    ? decaEvents.filter(e => e.clusterId === pickingCluster)
    : [];

  const selectedEvent = decaEvents.find(e => e.id === eventForm.selectedEventId);

  const howHeardLabels: Record<string, string> = {
    word_of_mouth: 'Word of mouth',
    instagram: 'Instagram',
    chapter: 'My DECA chapter',
    google: 'Google',
    other: 'Other',
  };

  function handleSaveEvent() {
    updateUser({
      selectedEventId: eventForm.selectedEventId,
      nextCompetitionDate: eventForm.nextCompetitionDate || null,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function handleSaveAccount() {
    updateUser({
      firstName: accountForm.firstName,
      email: accountForm.email,
      state: accountForm.state,
    });
    setEditingAccount(false);
  }

  function handleSaveNotifs() {
    updateUser({
      emailNotifications: notifForm.emailNotifications,
      pushNotifications: notifForm.pushNotifications,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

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

          {/* DECA Event & Competition */}
          <div className="bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,114,206,0.08)]">
            <h2 className="font-bold text-[#1A1A2E] text-lg mb-1">DECA Event & Competition</h2>
            <p className="text-xs text-[#9AA1AF] mb-4">Changing your event updates your cluster and all your content.</p>

            {/* Current selection display */}
            {selectedEvent && (
              <div className="mb-4 px-4 py-3 bg-[#F8F5F0] rounded-xl">
                <p className="text-xs text-[#9AA1AF] mb-0.5">Current event</p>
                <p className="font-bold text-[#0072ce]">{selectedEvent.abbreviation}</p>
                <p className="text-sm text-[#1A1A2E]">{selectedEvent.name}</p>
              </div>
            )}

            {/* Step 1: cluster picker */}
            <p className="text-sm font-semibold text-[#5A6275] mb-2">Choose career cluster</p>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {clusters.map(c => (
                <button
                  key={c.id}
                  onClick={() => setPickingCluster(c.id)}
                  className={`p-3 rounded-xl text-left border-2 transition-all ${
                    pickingCluster === c.id
                      ? 'border-[#0072ce] bg-[#C2E0FF]'
                      : 'border-[#C8BFB5] bg-white hover:border-[#0072ce]'
                  }`}
                >
                  <div className="text-xl mb-1">{c.emoji}</div>
                  <div className="text-xs font-semibold text-[#1A1A2E] leading-tight">{c.name}</div>
                </button>
              ))}
            </div>

            {/* Step 2: events for cluster */}
            {pickingCluster && eventsForCluster.length > 0 && (
              <div className="space-y-1.5 mb-4">
                <p className="text-sm font-semibold text-[#5A6275] mb-2">Choose your event</p>
                {eventsForCluster.map(e => (
                  <button
                    key={e.id}
                    onClick={() => setEventForm(f => ({ ...f, selectedEventId: e.id }))}
                    className={`w-full p-3 rounded-xl text-left border-2 transition-all ${
                      eventForm.selectedEventId === e.id
                        ? 'border-[#0072ce] bg-[#C2E0FF]'
                        : 'border-transparent bg-[#F8F5F0] hover:border-[#0072ce]'
                    }`}
                  >
                    <span className="font-bold text-[#0072ce] text-sm">{e.abbreviation}</span>
                    <span className="text-sm text-[#1A1A2E] ml-2">{e.name}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Next competition date */}
            <div className="flex flex-col gap-1 mb-4">
              <label className="text-sm font-semibold text-[#5A6275]">Next competition date</label>
              <input
                type="date"
                value={eventForm.nextCompetitionDate}
                onChange={e => setEventForm(f => ({ ...f, nextCompetitionDate: e.target.value }))}
                className="w-full bg-[#F8F5F0] border border-[#C8BFB5] rounded-xl px-4 py-3 text-[#1A1A2E] focus:outline-none focus:border-[#0072ce] transition-colors"
              />
            </div>

            {/* ICDC countdown */}
            <IcdcCountdown />

            <div className="mt-4">
              <Button onClick={handleSaveEvent} className="w-full">
                {saved ? (
                  <><Check size={16} className="mr-2" /> Saved!</>
                ) : (
                  'Save Event & Date'
                )}
              </Button>
            </div>
          </div>

          {/* Account Info — locked by default */}
          <div className="bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,114,206,0.08)]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-[#1A1A2E] text-lg">Account Info</h2>
              <button
                onClick={() => setEditingAccount(e => !e)}
                className="text-sm font-semibold text-[#0072ce] hover:text-[#005099] transition-colors"
              >
                {editingAccount ? 'Cancel' : 'Edit'}
              </button>
            </div>
            {editingAccount ? (
              <div className="space-y-4">
                <Input
                  label="First name"
                  value={accountForm.firstName}
                  onChange={e => setAccountForm(f => ({ ...f, firstName: e.target.value }))}
                />
                <Input
                  label="Email"
                  type="email"
                  value={accountForm.email}
                  onChange={e => setAccountForm(f => ({ ...f, email: e.target.value }))}
                />
                <Select
                  label="State"
                  value={accountForm.state}
                  onChange={e => setAccountForm(f => ({ ...f, state: e.target.value }))}
                  options={stateOptions}
                />
                <Button onClick={handleSaveAccount} className="w-full">Save Account Info</Button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-[#F1EDE6]">
                  <span className="text-sm text-[#9AA1AF]">Name</span>
                  <span className="text-sm font-semibold text-[#1A1A2E]">{user.firstName}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[#F1EDE6]">
                  <span className="text-sm text-[#9AA1AF]">Email</span>
                  <span className="text-sm font-semibold text-[#1A1A2E]">{user.email}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-[#9AA1AF]">State</span>
                  <span className="text-sm font-semibold text-[#1A1A2E]">{user.state || '—'}</span>
                </div>
              </div>
            )}
          </div>

          {/* Reading Stats */}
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

          {/* How Found Us (read-only) */}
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
                { key: 'emailNotifications' as const, label: 'Email notifications', desc: 'Weekly articles and competition reminders' },
                { key: 'pushNotifications' as const, label: 'Push notifications', desc: 'Coming soon in the mobile app' },
              ].map(({ key, label, desc }) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm text-[#1A1A2E]">{label}</p>
                    <p className="text-xs text-[#9AA1AF]">{desc}</p>
                  </div>
                  <button
                    onClick={() => {
                      setNotifForm(f => ({ ...f, [key]: !f[key] }));
                    }}
                    className={`w-12 h-6 rounded-full transition-colors relative ${
                      notifForm[key] ? 'bg-[#0072ce]' : 'bg-[#C8BFB5]'
                    }`}
                  >
                    <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                      notifForm[key] ? 'translate-x-[26px]' : 'translate-x-0.5'
                    }`} />
                  </button>
                </div>
              ))}
            </div>
            <Button onClick={handleSaveNotifs} className="w-full mt-4" variant="secondary">
              Save Notification Preferences
            </Button>
          </div>
        </div>
      </AppLayout>
    </AuthGuard>
  );
}
