'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { CheckCircle, Target, Bookmark, Zap, ChevronDown } from 'lucide-react';

const valueProps = [
  {
    icon: Target,
    title: 'Mapped to your exact KPI',
    desc: 'Every article is tagged to specific DECA performance indicators. No more searching — find exactly what your roleplay needs.',
    detail: 'When you browse by KPI, you see articles vetted by former DECA competitors who know which content actually wins roleplays.',
  },
  {
    icon: CheckCircle,
    title: 'The key takeaway, highlighted',
    desc: 'Each article surfaces the 1–2 sentences most applicable to your KPI. Skip the noise and get straight to the insight.',
    detail: 'Our team reads every article and manually marks the sentences most likely to impress a DECA judge — no AI guessing.',
  },
  {
    icon: Bookmark,
    title: 'Saved and auto-organized',
    desc: 'Bookmark articles as you go. They automatically sort by instructional area so you can review by topic before your competition.',
    detail: 'Your saved articles page becomes your personalized study guide — organized exactly the way DECA organizes its exam blueprint.',
  },
  {
    icon: Zap,
    title: 'Practice with real scenarios',
    desc: 'Each article includes a mini-roleplay prompt. Practice applying the trend to a realistic business scenario before competition day.',
    detail: 'The practice prompts are written in second-person ("You are...") to simulate the real DECA roleplay experience as closely as possible.',
  },
];

const steps = [
  {
    num: '01',
    title: 'Pick your DECA event',
    desc: "Tell us which event you're competing in. We'll load your cluster, instructional areas, and all relevant KPIs automatically.",
    emoji: '📋',
    screen: 'Event Setup',
  },
  {
    num: '02',
    title: 'Browse your instructional areas',
    desc: "Every KPI from your event's exam blueprint is waiting for you. Click into any area to see all related performance indicators.",
    emoji: '📚',
    screen: 'KPI Explorer',
  },
  {
    num: '03',
    title: 'Read with the key sentence highlighted',
    desc: "Articles are summarized in your cluster's language. The most applicable sentence to each KPI is highlighted in yellow.",
    emoji: '✍️',
    screen: 'Article View',
  },
  {
    num: '04',
    title: 'Save and study',
    desc: 'Bookmark articles. They auto-organize by instructional area so review is effortless the week before your competition.',
    emoji: '🔖',
    screen: 'Saved Articles',
  },
];

export default function LandingPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [expandedProp, setExpandedProp] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#F8F5F0]">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-[#F1EDE6]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🐬</span>
            <span className="font-bold text-[#005099] text-xl">Decalyze</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-[#5A6275] font-semibold text-sm hover:text-[#1A1A2E] transition-colors">
              Log in
            </Link>
            <Link href="/signup">
              <Button size="sm">Get Started Free</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-[#C2E0FF] text-[#005099] px-4 py-2 rounded-full text-sm font-semibold mb-8">
          <span className="dolphin-wave text-base">🐬</span>
          Built by 2× ICDC qualifiers, for every DECA competitor
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-[#1A1A2E] leading-tight mb-6">
          Win your next DECA roleplay<br />
          <span className="text-[#0072ce]">with real-world trends.</span>
        </h1>
        <p className="text-xl text-[#5A6275] max-w-2xl mx-auto mb-10 leading-relaxed">
          Browse articles mapped to your exact KPIs. See the key takeaway highlighted.
          Save to favorites, organized automatically by instructional area.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/signup">
            <Button size="lg">Get Started Free</Button>
          </Link>
          <a href="#how-it-works">
            <Button size="lg" variant="secondary">See How It Works</Button>
          </a>
        </div>

        {/* Hero visual */}
        <div className="mt-16 relative">
          <div className="bg-white rounded-3xl shadow-[0_16px_48px_rgba(0,0,0,0.12)] p-8 max-w-3xl mx-auto text-left">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-[#E05252]" />
              <div className="w-3 h-3 rounded-full bg-[#F5A623]" />
              <div className="w-3 h-3 rounded-full bg-[#4CAF7D]" />
              <div className="flex-1 bg-[#F1EDE6] rounded-full h-6 ml-2" />
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[#0072ce] font-bold text-sm">KPI:</span>
                <span className="text-sm text-[#1A1A2E] font-semibold">Describe the concept of digital marketing</span>
              </div>
              <p className="text-sm text-[#5A6275] leading-relaxed">
                Nike spent decades building its brand through television ads and celebrity endorsements. But over the past three years, the company has fundamentally shifted how it communicates with customers — moving the majority of its promotional spending to direct digital channels.
              </p>
              <div className="my-3 p-3 rounded-xl bg-[#FFF3A3]">
                <p className="text-xs font-semibold text-[#7a5c00] mb-1">🔑 This connects to: Digital Marketing</p>
                <p className="text-sm text-[#1A1A2E]">
                  {"Nike's shift to direct digital channels gave the company real-time data on customer preferences, enabling far more targeted promotional campaigns than any mass-media approach could achieve."}
                </p>
              </div>
              <div className="flex gap-3 pt-2">
                <button className="px-4 py-2 bg-[#0072ce] text-white rounded-full text-xs font-semibold">Read Full Article</button>
                <button className="px-4 py-2 bg-[#F1EDE6] text-[#5A6275] rounded-full text-xs font-semibold">🔖 Save</button>
              </div>
            </div>
          </div>
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#C2E0FF] rounded-full opacity-40 -z-10" />
          <div className="absolute -bottom-4 -left-8 w-16 h-16 bg-[#C6F0D0] rounded-full opacity-50 -z-10" />
        </div>
      </section>

      {/* Value Props */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-[#1A1A2E] text-center mb-4">Why Decalyze?</h2>
          <p className="text-[#5A6275] text-center mb-12 max-w-xl mx-auto">
            Every feature is designed around one goal: helping you walk into your next roleplay with real preparation.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {valueProps.map(({ icon: Icon, title, desc, detail }, i) => (
              <div
                key={i}
                className="bg-[#F8F5F0] rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,114,206,0.08)] cursor-pointer hover:shadow-[0_6px_24px_rgba(0,114,206,0.18)] transition-shadow"
                onClick={() => setExpandedProp(expandedProp === i ? null : i)}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#C2E0FF] rounded-xl shrink-0">
                    <Icon size={22} className="text-[#005099]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 justify-between">
                      <h3 className="font-bold text-[#1A1A2E] text-lg">{title}</h3>
                      <ChevronDown
                        size={16}
                        className={`text-[#9AA1AF] transition-transform ${expandedProp === i ? 'rotate-180' : ''}`}
                      />
                    </div>
                    <p className="text-[#5A6275] mt-1 text-sm leading-relaxed">{desc}</p>
                    {expandedProp === i && (
                      <p className="text-[#1A1A2E] mt-3 text-sm leading-relaxed bg-white rounded-xl p-3 border border-[#C8BFB5]">
                        {detail}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-[#1A1A2E] text-center mb-4">How It Works</h2>
          <p className="text-[#5A6275] text-center mb-12 max-w-xl mx-auto">
            Four steps from sign-up to being prepared for your next competition.
          </p>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              {steps.map((step, i) => (
                <div
                  key={i}
                  className={`p-5 rounded-2xl cursor-pointer transition-all ${activeStep === i ? 'bg-[#0072ce] text-white shadow-[0_6px_24px_rgba(0,114,206,0.3)]' : 'bg-white hover:bg-[#F1EDE6]'}`}
                  onClick={() => setActiveStep(i)}
                >
                  <div className="flex items-start gap-4">
                    <span className={`text-3xl font-bold leading-none ${activeStep === i ? 'text-white/40' : 'text-[#C8BFB5]'}`}>
                      {step.num}
                    </span>
                    <div>
                      <h3 className={`font-bold text-lg ${activeStep === i ? 'text-white' : 'text-[#1A1A2E]'}`}>{step.title}</h3>
                      <p className={`text-sm mt-1 leading-relaxed ${activeStep === i ? 'text-white/80' : 'text-[#5A6275]'}`}>{step.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-3xl shadow-[0_16px_48px_rgba(0,0,0,0.12)] p-8 min-h-72 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">{steps[activeStep].emoji}</div>
                <p className="font-bold text-[#1A1A2E] text-xl">{steps[activeStep].screen}</p>
                <p className="text-[#5A6275] text-sm mt-2 max-w-xs">{steps[activeStep].desc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About / Credibility */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-[#1A1A2E] mb-4">Built by competitors, for competitors.</h2>
          <p className="text-[#5A6275] text-lg leading-relaxed mb-6">
            {"We built Decalyze because we needed it. As two-time ICDC qualifiers with top-10 finishes and a top roleplay in New York — one of the most competitive DECA states in the country — we know exactly what separates a good roleplay from a great one."}
          </p>
          <p className="text-[#5A6275] text-lg leading-relaxed mb-10">
            {"It's not memorizing KPI definitions. It's walking in with a real example of a real company doing the real thing your judge is about to ask you about. That's what Decalyze gives you."}
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { stat: '2×', label: 'ICDC Qualifiers' },
              { stat: 'Top 10', label: 'National Finishers' },
              { stat: '#1', label: 'Roleplay in New York State' },
            ].map(({ stat, label }) => (
              <div key={label} className="bg-[#F8F5F0] rounded-2xl p-6">
                <div className="text-3xl font-bold text-[#0072ce] mb-1">{stat}</div>
                <div className="text-sm text-[#5A6275] font-semibold">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials placeholder */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-[#1A1A2E] text-center mb-4">What competitors are saying</h2>
          <p className="text-[#5A6275] text-center mb-12">{"Testimonials coming soon — we just launched!"}</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,114,206,0.08)]">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(s => <span key={s} className="text-yellow-400 text-lg">★</span>)}
                </div>
                <div className="h-16 bg-[#F1EDE6] rounded-xl mb-4 flex items-center justify-center">
                  <span className="text-xs text-[#9AA1AF]">Testimonial coming soon</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#C2E0FF] rounded-full" />
                  <div>
                    <div className="h-3 bg-[#F1EDE6] rounded w-20 mb-1" />
                    <div className="h-2 bg-[#F1EDE6] rounded w-16" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#0072ce] py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <span className="text-5xl mb-4 block dolphin-wave">🐬</span>
          <h2 className="text-4xl font-bold text-white mb-4">Ready to win?</h2>
          <p className="text-white/80 text-lg mb-8">Join Decalyze free. Start browsing real articles mapped to your KPIs in under 2 minutes.</p>
          <Link href="/signup">
            <Button variant="secondary" size="lg">Get Started Free →</Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A2E] text-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🐬</span>
                <span className="font-bold text-xl">Decalyze</span>
              </div>
              <p className="text-white/60 text-sm max-w-xs">Apply real-world business trends to your DECA roleplay — and win.</p>
            </div>
            <div className="flex gap-12">
              <div>
                <p className="font-semibold text-sm mb-3 text-white/80">Product</p>
                <div className="space-y-2">
                  <Link href="/signup" className="block text-sm text-white/60 hover:text-white transition-colors">Sign Up</Link>
                  <Link href="/login" className="block text-sm text-white/60 hover:text-white transition-colors">Log In</Link>
                </div>
              </div>
              <div>
                <p className="font-semibold text-sm mb-3 text-white/80">Company</p>
                <div className="space-y-2">
                  <Link href="/about" className="block text-sm text-white/60 hover:text-white transition-colors">About</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between gap-4 text-white/40 text-xs">
            <p>Made with 💙 for DECA students</p>
            <p>© {new Date().getFullYear()} Decalyze. A nonprofit educational platform.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
