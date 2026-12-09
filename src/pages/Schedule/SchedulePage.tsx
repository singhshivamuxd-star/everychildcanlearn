import React, { useState } from 'react';
import { CheckCircle2, User, Users, AlertCircle } from 'lucide-react';

export const SchedulePage: React.FC = () => {
  const [tutoringType, setTutoringType] = useState<'1-on-1' | 'small-group'>('1-on-1');
  const [subject, setSubject] = useState('Reading & Orton-Gillingham');
  const [preferredDay, setPreferredDay] = useState('Monday');
  const [preferredTime, setPreferredTime] = useState('After School (3:30 PM – 5:30 PM)');
  const [parentName, setParentName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!parentName.trim() || !email.trim() || !phone.trim()) {
      setError('Please fill in your name, email address, and phone number.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="screen-enter space-y-5 px-4 py-4 pb-8">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-charcoal">
          Rates & Enquiry
        </h1>
        <p className="mt-1 text-xs text-charcoal-muted">
          Select a tutoring option and send a scheduling enquiry.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setTutoringType('1-on-1')}
          className={`flex flex-col items-start rounded-2xl p-3.5 text-left transition ${
            tutoringType === '1-on-1'
              ? 'bg-sage text-white shadow-sm ring-2 ring-sage-dark'
              : 'bg-white text-charcoal ring-1 ring-sage-light'
          }`}
        >
          <User className="mb-2 h-5 w-5" />
          <p className="font-heading text-xs font-bold">One-on-One</p>
          <p className="mt-1 font-heading text-lg font-extrabold">$60 / hr</p>
          <p
            className={`mt-0.5 text-[10px] ${
              tutoringType === '1-on-1' ? 'text-white/90' : 'text-charcoal-muted'
            }`}
          >
            Individualized 1:1
          </p>
        </button>

        <button
          type="button"
          onClick={() => setTutoringType('small-group')}
          className={`flex flex-col items-start rounded-2xl p-3.5 text-left transition ${
            tutoringType === 'small-group'
              ? 'bg-sage text-white shadow-sm ring-2 ring-sage-dark'
              : 'bg-white text-charcoal ring-1 ring-sage-light'
          }`}
        >
          <Users className="mb-2 h-5 w-5" />
          <p className="font-heading text-xs font-bold">Small Group</p>
          <p className="mt-1 font-heading text-lg font-extrabold">$30 / hr</p>
          <p
            className={`mt-0.5 text-[10px] ${
              tutoringType === 'small-group'
                ? 'text-white/90'
                : 'text-charcoal-muted'
            }`}
          >
            Per student (2+)
          </p>
        </button>
      </div>

      {submitted ? (
        <div className="rounded-3xl bg-sage-light p-5 text-center ring-1 ring-sage">
          <CheckCircle2 className="mx-auto h-10 w-10 text-sage-dark" />
          <h2 className="mt-2 font-heading text-base font-extrabold text-charcoal">
            Demo Enquiry Submitted
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
            Thank you, {parentName}! Your {tutoringType === '1-on-1' ? 'One-on-One' : 'Small Group'} enquiry for{' '}
            <span className="font-semibold text-charcoal">{subject}</span> has
            been submitted locally for demonstration purposes. No actual
            appointment has been booked.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setParentName('');
              setEmail('');
              setPhone('');
              setMessage('');
            }}
            className="mt-4 rounded-full bg-sage px-5 py-2 text-xs font-bold text-white"
          >
            Submit Another Enquiry
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-3.5 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-sage-light/80"
        >
          <h2 className="font-heading text-base font-extrabold text-charcoal">
            Tutoring Enquiry Form
          </h2>

          {error && (
            <div className="flex items-start gap-2 rounded-xl bg-peach-light p-3 text-xs text-charcoal ring-1 ring-peach">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-charcoal" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-charcoal">
              Subject / Focus Area
            </label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-xl border border-sage-light bg-cream px-3 py-2.5 text-xs text-charcoal focus:border-sage focus:outline-none"
            >
              <option>Reading & Orton-Gillingham</option>
              <option>Writing & Spelling</option>
              <option>Math Support</option>
              <option>ESL Support</option>
              <option>Parent Consultation / IEP</option>
              <option>Assessment of Learning Needs</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-charcoal">
                Preferred Day
              </label>
              <select
                value={preferredDay}
                onChange={(e) => setPreferredDay(e.target.value)}
                className="w-full rounded-xl border border-sage-light bg-cream px-3 py-2.5 text-xs text-charcoal focus:border-sage focus:outline-none"
              >
                <option>Monday</option>
                <option>Tuesday</option>
                <option>Wednesday</option>
                <option>Thursday</option>
                <option>Friday</option>
                <option>Weekend</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-semibold text-charcoal">
                Preferred Time
              </label>
              <select
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full rounded-xl border border-sage-light bg-cream px-3 py-2.5 text-xs text-charcoal focus:border-sage focus:outline-none"
              >
                <option>After School (3:30 PM – 5:30 PM)</option>
                <option>Evening (5:30 PM – 7:30 PM)</option>
                <option>Morning / Daytime</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-charcoal">
              Parent / Guardian Name *
            </label>
            <input
              type="text"
              value={parentName}
              onChange={(e) => setParentName(e.target.value)}
              placeholder="Your full name"
              className="w-full rounded-xl border border-sage-light bg-cream px-3 py-2.5 text-xs text-charcoal focus:border-sage focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-charcoal">
                Email *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-sage-light bg-cream px-3 py-2.5 text-xs text-charcoal focus:border-sage focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-charcoal">
                Phone *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="604-000-0000"
                className="w-full rounded-xl border border-sage-light bg-cream px-3 py-2.5 text-xs text-charcoal focus:border-sage focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-charcoal">
              Additional Message
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your child's grade, strengths, or learning goals..."
              className="w-full rounded-xl border border-sage-light bg-cream px-3 py-2 text-xs text-charcoal focus:border-sage focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-sage py-3 text-xs font-bold text-white shadow-sm transition hover:bg-sage-dark active:scale-[0.98]"
          >
            Submit Enquiry
          </button>
        </form>
      )}
    </div>
  );
};
