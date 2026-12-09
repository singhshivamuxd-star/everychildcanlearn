import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Calendar, AlertCircle } from 'lucide-react';

export const BookingConfirmationPage: React.FC = () => {
  const navigate = useNavigate();
  const [parentName, setParentName] = useState('');
  const [email, setEmail] = useState('');
  const [studentGrade, setStudentGrade] = useState('Grade 3');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!parentName.trim() || !email.trim()) {
      setError('Please enter your name and email address.');
      return;
    }
    setConfirmed(true);
  };

  return (
    <div className="screen-enter space-y-5 px-4 py-4 pb-8">
      <div>
        <h1 className="font-headline text-2xl font-semibold text-light-on-surface">
          Booking & Intake
        </h1>
        <p className="mt-1 text-xs text-light-on-surface-variant">
          Complete your student intake details (frontend demo).
        </p>
      </div>

      {confirmed ? (
        <div className="rounded-xl bg-light-surface-container-lowest p-5 text-center shadow-xs ring-1 ring-success/40 space-y-3">
          <CheckCircle2 className="mx-auto h-10 w-10 text-success" />
          <h2 className="font-headline text-lg font-semibold text-light-on-surface">
            Demo Request Confirmed
          </h2>
          <p className="text-xs leading-relaxed text-light-on-surface-variant">
            Thank you, {parentName}! Your intake request for {studentGrade} has been submitted locally for demonstration purposes.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="w-full rounded-full bg-light-primary py-2.5 text-xs font-semibold text-light-on-primary"
          >
            Return Home
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-3.5 rounded-xl bg-light-surface-container-lowest p-4 shadow-xs ring-1 ring-light-outline-variant/40"
        >
          <div className="flex items-center gap-2 rounded-lg bg-light-surface-container-low p-3 text-xs text-light-primary font-medium">
            <Calendar className="h-4 w-4 shrink-0" />
            <span>Selected: Thu, 4:00 PM • One-on-One ($60/hr)</span>
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-lg bg-light-error-container p-2.5 text-xs text-light-on-error-container">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-light-on-surface">
              Parent / Guardian Name *
            </label>
            <input
              type="text"
              value={parentName}
              onChange={(e) => setParentName(e.target.value)}
              placeholder="Your full name"
              className="w-full rounded-lg border border-light-outline-variant bg-light-background px-3 py-2 text-xs text-light-on-surface focus:border-light-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-light-on-surface">
              Email Address *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-light-outline-variant bg-light-background px-3 py-2 text-xs text-light-on-surface focus:border-light-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-light-on-surface">
              Student Grade
            </label>
            <select
              value={studentGrade}
              onChange={(e) => setStudentGrade(e.target.value)}
              className="w-full rounded-lg border border-light-outline-variant bg-light-background px-3 py-2 text-xs text-light-on-surface focus:border-light-primary focus:outline-none"
            >
              <option>Kindergarten – Grade 2</option>
              <option>Grade 3</option>
              <option>Grade 4 – Grade 5</option>
              <option>Grade 6 – Grade 7</option>
              <option>High School (Grade 8+)</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-light-on-surface">
              Learning Goals / Notes
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share any reading, writing, math, or IEP goals..."
              className="w-full rounded-lg border border-light-outline-variant bg-light-background px-3 py-2 text-xs text-light-on-surface focus:border-light-primary focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-light-secondary py-3 text-xs font-semibold text-light-on-secondary shadow-xs transition active:scale-[0.98]"
          >
            Confirm Demo Booking
          </button>
        </form>
      )}
    </div>
  );
};
