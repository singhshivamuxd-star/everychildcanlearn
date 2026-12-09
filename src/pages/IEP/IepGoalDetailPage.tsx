import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';

export const IepGoalDetailPage: React.FC = () => {
  const navigate = useNavigate();

  const milestones = [
    { label: 'Identify short & long vowel sounds', done: true },
    { label: 'Decode CVCe words with 85% accuracy', done: true },
    { label: 'Blend consonant digraphs (sh, ch, th)', done: false },
    { label: 'Read 60+ WPM in decodable passages', done: false },
  ];

  return (
    <div className="screen-enter space-y-5 px-4 py-4 pb-8">
      <section className="rounded-xl bg-light-surface-container-lowest p-4 shadow-xs ring-1 ring-light-outline-variant/40 space-y-2.5">
        <span className="inline-flex items-center gap-1 rounded-full bg-light-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-light-primary">
          <Sparkles className="h-3 w-3" />
          Reading • Orton-Gillingham
        </span>
        <h1 className="font-headline text-xl font-semibold text-light-on-surface">
          Phonemic Decoding & Blends
        </h1>
        <p className="text-xs leading-relaxed text-light-on-surface-variant">
          Student will decode unfamiliar single- and multi-syllable words using multisensory Orton-Gillingham syllabication rules with 85% accuracy.
        </p>
        <div className="pt-1">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-light-on-surface-variant">Current Mastery</span>
            <span className="font-mono font-semibold text-light-primary">78%</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-light-surface-container">
            <div className="h-full w-[78%] rounded-full bg-light-primary" />
          </div>
        </div>
      </section>

      <section className="rounded-xl bg-light-surface-container-lowest p-4 shadow-xs ring-1 ring-light-outline-variant/40 space-y-3">
        <h2 className="font-headline text-base font-semibold text-light-on-surface">
          Benchmarks & Milestones
        </h2>
        <div className="space-y-2.5">
          {milestones.map((m) => (
            <div key={m.label} className="flex items-start gap-2.5">
              <CheckCircle2
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  m.done ? 'text-success' : 'text-light-outline-variant'
                }`}
              />
              <span
                className={`text-xs ${
                  m.done
                    ? 'text-light-on-surface font-medium'
                    : 'text-light-on-surface-variant'
                }`}
              >
                {m.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl bg-light-surface-container-low p-4 ring-1 ring-light-outline-variant/50 space-y-1.5">
        <h2 className="font-headline text-sm font-semibold text-light-on-surface">
          Classroom Accommodations
        </h2>
        <p className="text-xs leading-relaxed text-light-on-surface-variant">
          • Extra processing time for oral reading{'\n'}
          • Visual sound-spelling reference chart{'\n'}
          • Chunked reading passages
        </p>
      </section>

      <button
        type="button"
        onClick={() => navigate('/messages')}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-light-primary py-3 text-xs font-semibold text-light-on-primary shadow-xs transition active:scale-[0.98]"
      >
        <MessageSquare className="h-4 w-4" />
        <span>Message Ms. Piekut About This Goal</span>
      </button>
    </div>
  );
};
