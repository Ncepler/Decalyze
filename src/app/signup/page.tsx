'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';
import { clusters, decaEvents, US_STATES } from '@/lib/data';
import { ChevronRight } from 'lucide-react';

type Step = 1 | 2 | 3;

interface FormData {
  firstName: string;
  email: string;
  password: string;
  selectedEventId: string;
  state: string;
  yearsInDeca: string;
  howHeardAboutUs: string;
  nextCompetitionDate: string;
}

const howHeardOptions = [
  { value: '', label: 'Select one...' },
  { value: 'word_of_mouth', label: 'Word of mouth' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'chapter', label: 'My DECA chapter' },
  { value: 'google', label: 'Google' },
  { value: 'other', label: 'Other' },
];

export default function SignupPage() {
  const { signup } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [pickingCluster, setPickingCluster] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>({
    firstName: '',
    email: '',
    password: '',
    selectedEventId: '',
    state: 'NY',
    yearsInDeca: '1',
    howHeardAboutUs: '',
    nextCompetitionDate: '',
  });

  const update = (key: keyof FormData, val: string) => setForm(f => ({ ...f, [key]: val }));

  async function handleComplete() {
    setLoading(true);
    setError('');
    const res = await signup({
      firstName: form.firstName,
      email: form.email,
      password: form.password,
      selectedEventId: form.selectedEventId || decaEvents[0].id,
      state: form.state,
      yearsInDeca: parseInt(form.yearsInDeca),
      howHeardAboutUs: form.howHeardAboutUs || 'other',
      nextCompetitionDate: form.nextCompetitionDate || null,
    });
    if (res.success) {
      router.push('/dashboard');
    } else {
      setError(res.error || 'Signup failed.');
      setLoading(false);
      setStep(1);
    }
  }

  const stateOptions = [
    { value: '', label: 'Select your state...' },
    ...US_STATES.map(s => ({ value: s, label: s })),
  ];

  const eventsForCluster = pickingCluster
    ? decaEvents.filter(e => e.clusterId === pickingCluster)
    : [];

  const selectedEvent = decaEvents.find(e => e.id === form.selectedEventId);

  return (
    <div className="min-h-screen bg-[#F8F5F0] flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="text-3xl">🐬</span>
            <span className="font-bold text-[#005099] text-2xl">Decalyze</span>
          </Link>
        </div>

        {/* Progress */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map(s => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-all ${s <= step ? 'bg-[#0072ce]' : 'bg-[#C8BFB5]'}`}
            />
          ))}
        </div>

        {/* Step 1: Account */}
        {step === 1 && (
          <div className="bg-white rounded-2xl p-8 shadow-[0_2px_12px_rgba(0,114,206,0.08)] fade-in">
            <h1 className="text-2xl font-bold text-[#1A1A2E] mb-2">{"Let's get you set up"}</h1>
            <p className="text-[#5A6275] mb-6 text-sm">Create your account to get started.</p>
            <div className="space-y-4">
              <Input
                label="First name"
                value={form.firstName}
                onChange={e => update('firstName', e.target.value)}
                placeholder="Your first name"
                required
              />
              <Input
                label="Email"
                type="email"
                value={form.email}
                onChange={e => update('email', e.target.value)}
                placeholder="you@school.edu"
                required
              />
              <Input
                label="Password"
                type="password"
                value={form.password}
                onChange={e => update('password', e.target.value)}
                placeholder="At least 8 characters"
                required
                minLength={8}
              />
              {error && <p className="text-sm text-[#E05252]">{error}</p>}
              <Button
                className="w-full"
                onClick={() => {
                  if (!form.firstName || !form.email || form.password.length < 8) return;
                  setStep(2);
                }}
                disabled={!form.firstName || !form.email || form.password.length < 8}
              >
                Continue <ChevronRight size={16} className="ml-1" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Personalization */}
        {step === 2 && (
          <div className="bg-white rounded-2xl p-8 shadow-[0_2px_12px_rgba(0,114,206,0.08)] fade-in">
            <h1 className="text-2xl font-bold text-[#1A1A2E] mb-2">Tell us about you</h1>
            <p className="text-[#5A6275] mb-6 text-sm">
              {"Hey, "}<span className="font-semibold text-[#1A1A2E]">{form.firstName}</span>{"! Let's personalize your experience."}
            </p>
            <div className="space-y-4">

              {/* DECA Event Picker — two-step */}
              <div>
                <p className="text-sm font-semibold text-[#5A6275] mb-2">Which DECA event are you competing in?</p>

                {selectedEvent && (
                  <div className="mb-3 px-3 py-2 bg-[#C2E0FF] rounded-xl text-sm">
                    <span className="font-bold text-[#0072ce]">{selectedEvent.abbreviation}</span>
                    <span className="text-[#1A1A2E] ml-2">{selectedEvent.name}</span>
                  </div>
                )}

                {/* Step 1: Pick cluster */}
                <div className="grid grid-cols-2 gap-2 mb-3">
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

                {/* Step 2: Events for cluster */}
                {pickingCluster && eventsForCluster.length > 0 && (
                  <div className="space-y-1.5 max-h-48 overflow-y-auto">
                    {eventsForCluster.map(e => (
                      <button
                        key={e.id}
                        onClick={() => update('selectedEventId', e.id)}
                        className={`w-full p-3 rounded-xl text-left border-2 transition-all ${
                          form.selectedEventId === e.id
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
              </div>

              <Select
                label="What state are you in?"
                value={form.state}
                onChange={e => update('state', e.target.value)}
                options={stateOptions}
              />
              <div>
                <p className="text-sm font-semibold text-[#5A6275] mb-2">{"How many years have you been in DECA?"}</p>
                <div className="flex gap-3">
                  {['1', '2', '3', '4+'].map(y => (
                    <button
                      key={y}
                      onClick={() => update('yearsInDeca', y === '4+' ? '4' : y)}
                      className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all ${
                        form.yearsInDeca === (y === '4+' ? '4' : y)
                          ? 'bg-[#0072ce] text-white'
                          : 'bg-[#F8F5F0] text-[#5A6275] hover:bg-[#F1EDE6]'
                      }`}
                    >
                      {y}
                    </button>
                  ))}
                </div>
              </div>
              <Select
                label="How did you hear about us?"
                value={form.howHeardAboutUs}
                onChange={e => update('howHeardAboutUs', e.target.value)}
                options={howHeardOptions}
              />
              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-[#5A6275]">When is your next competition?</label>
                <input
                  type="date"
                  value={form.nextCompetitionDate}
                  onChange={e => update('nextCompetitionDate', e.target.value)}
                  className="w-full bg-[#F8F5F0] border border-[#C8BFB5] rounded-xl px-4 py-3 text-[#1A1A2E] focus:outline-none focus:border-[#0072ce] transition-colors"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <Button variant="secondary" onClick={() => setStep(1)} className="flex-1">Back</Button>
                <Button className="flex-1" onClick={() => setStep(3)}>
                  Continue <ChevronRight size={16} className="ml-1" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Mascot welcome */}
        {step === 3 && (
          <div className="bg-white rounded-2xl p-8 shadow-[0_2px_12px_rgba(0,114,206,0.08)] text-center fade-in">
            <div className="text-7xl mb-4 dolphin-wave">🐬</div>
            <h1 className="text-2xl font-bold text-[#1A1A2E] mb-3">
              {"Nice to meet you, "}{form.firstName}{"!"}
            </h1>
            <p className="text-[#5A6275] mb-8 leading-relaxed">
              {"Your Deca Dolphin is ready to help you prep. Let's get you browsing real articles mapped to your KPIs — and winning your next roleplay."}
            </p>
            <Button className="w-full" loading={loading} onClick={handleComplete}>
              {"Let's go →"}
            </Button>
          </div>
        )}

        <p className="text-center text-sm text-[#5A6275] mt-6">
          Already have an account?{' '}
          <Link href="/login" className="text-[#0072ce] font-semibold hover:text-[#005099]">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
