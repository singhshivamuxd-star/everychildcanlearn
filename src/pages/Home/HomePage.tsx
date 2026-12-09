import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  Clock,
  Sparkles,
  BookOpen,
  PenTool,
  Calculator,
  ArrowRight,
  CheckCircle2,
  MapPin,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedSessionType, setSelectedSessionType] = useState<'1-on-1' | 'small-group'>('1-on-1');
  const [selectedSlot, setSelectedSlot] = useState('Thu, 4:00 PM');

  const slots = ['Tue, 3:30 PM', 'Thu, 4:00 PM', 'Fri, 4:30 PM', 'Sat, 10:00 AM'];

  return (
    <div className="screen-enter space-y-5 px-4 py-4 pb-8">
      {/* Hero Card */}
      <section className="relative overflow-hidden rounded-xl bg-light-primary p-5 text-light-on-primary shadow-sm">
        <div className="relative z-10 space-y-2.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-light-on-primary-container">
            <MapPin className="h-3 w-3" />
            North Vancouver, BC
          </span>
          <h1 className="font-headline text-2xl font-semibold leading-tight">
            Every Child Can Learn!
          </h1>
          <p className="text-xs leading-relaxed text-white/85">
            Orton-Gillingham multisensory tutoring, IEP advocacy, and confidence-building support with Ms. Izabela Piekut.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => navigate('/booking-confirmation')}
              className="flex items-center gap-1.5 rounded-full bg-light-surface-container-lowest px-4 py-2 text-xs font-semibold text-light-primary shadow-xs transition active:scale-95"
            >
              <span>Book Consultation</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/profile')}
              className="rounded-full bg-white/15 px-4 py-2 text-xs font-medium text-white ring-1 ring-white/30 transition active:scale-95"
            >
              Meet Ms. Piekut
            </button>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/10" />
      </section>

      {/* Quick Booking Selector */}
      <section className="rounded-xl bg-light-surface-container-lowest p-4 shadow-xs ring-1 ring-light-outline-variant/40 space-y-3.5">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-base font-semibold text-light-on-surface">
            Quick Session Booking
          </h2>
          <span className="font-mono text-xs font-medium text-light-primary">
            {selectedSessionType === '1-on-1' ? '$60/hr' : '$30/hr'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setSelectedSessionType('1-on-1')}
            className={`rounded-lg p-2.5 text-left transition ${
              selectedSessionType === '1-on-1'
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-container-low text-light-on-surface'
            }`}
          >
            <p className="text-xs font-semibold">One-on-One</p>
            <p className="text-[11px] opacity-85">$60 / hour</p>
          </button>
          <button
            type="button"
            onClick={() => setSelectedSessionType('small-group')}
            className={`rounded-lg p-2.5 text-left transition ${
              selectedSessionType === 'small-group'
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-container-low text-light-on-surface'
            }`}
          >
            <p className="text-xs font-semibold">Small Group</p>
            <p className="text-[11px] opacity-85">$30 / student</p>
          </button>
        </div>

        <div>
          <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-light-on-surface-variant">
            <Clock className="h-3.5 w-3.5 text-light-primary" />
            Available Times
          </p>
          <div className="grid grid-cols-2 gap-2">
            {slots.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedSlot(slot)}
                className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition ${
                  selectedSlot === slot
                    ? 'border-light-primary bg-light-primary/10 text-light-primary font-semibold'
                    : 'border-light-outline-variant/60 bg-light-surface-container-lowest text-light-on-surface-variant'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('/booking-confirmation')}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-light-secondary py-2.5 text-xs font-semibold text-light-on-secondary shadow-xs transition active:scale-[0.98]"
        >
          <Calendar className="h-4 w-4" />
          <span>Continue with {selectedSlot}</span>
        </button>
      </section>

      {/* Core Programs */}
      <section className="space-y-2.5">
        <h2 className="font-headline text-base font-semibold text-light-on-surface">
          Specialized Support
        </h2>
        <div className="grid grid-cols-1 gap-2.5">
          {[
            {
              title: 'Orton-Gillingham Reading & Spelling',
              desc: 'Phonological awareness, decoding, fluency & encoding.',
              icon: BookOpen,
              route: '/practice',
            },
            {
              title: 'Writing & Dysgraphia Support',
              desc: 'Letter formation, penmanship & written expression.',
              icon: PenTool,
              route: '/practice',
            },
            {
              title: 'Math Fluency & Concepts',
              desc: 'Concrete-to-abstract number sense & problem solving.',
              icon: Calculator,
              route: '/iep',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                onClick={() => navigate(item.route)}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-xl bg-light-surface-container-lowest p-3.5 shadow-xs ring-1 ring-light-outline-variant/40 transition active:scale-[0.99]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-light-surface-container-low text-light-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-title text-sm font-semibold text-light-on-surface">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-light-on-surface-variant">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-light-outline" />
              </div>
            );
          })}
        </div>
      </section>

      {/* IEP & Parent Partnership */}
      <section
        onClick={() => navigate('/iep')}
        className="cursor-pointer rounded-xl bg-light-surface-container-low p-4 ring-1 ring-light-outline-variant/50 transition active:scale-[0.99]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-light-primary">
              <Sparkles className="h-3.5 w-3.5" />
              IEP Progress & Advocacy
            </span>
            <h3 className="font-headline text-sm font-semibold text-light-on-surface">
              Track Goals & Milestones
            </h3>
            <p className="text-xs text-light-on-surface-variant">
              View active literacy & math IEP goals, accommodations, and session notes.
            </p>
          </div>
          <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
        </div>
      </section>
    </div>
  );
};
