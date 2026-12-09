import React, { useState } from 'react';
import { Eye, Headphones, Activity, Hand, Volume2, CheckCircle2 } from 'lucide-react';

export const PracticePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visual' | 'auditory' | 'kinesthetic' | 'tactile'>('visual');
  const [completed, setCompleted] = useState<string[]>([]);

  const pathways = [
    { id: 'visual' as const, label: 'Visual', icon: Eye, activity: 'Flashcard Phonogram Drill: "sh", "ch", "th", "wh"' },
    { id: 'auditory' as const, label: 'Auditory', icon: Headphones, activity: 'Sound Blending: /ch/ - /i/ - /p/ → "chip"' },
    { id: 'kinesthetic' as const, label: 'Kinesthetic', icon: Activity, activity: 'Air Writing: Trace "sh" in large arm movements' },
    { id: 'tactile' as const, label: 'Tactile', icon: Hand, activity: 'Sand Tray Tracing: Write "th" while saying /th/' },
  ];

  const current = pathways.find((p) => p.id === activeTab)!;

  const toggleComplete = (id: string) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="screen-enter space-y-5 px-4 py-4 pb-8">
      <div>
        <h1 className="font-headline text-2xl font-semibold text-light-on-surface">
          Multi-Sensory Practice
        </h1>
        <p className="mt-1 text-xs text-light-on-surface-variant">
          Orton-Gillingham 4-pathway home practice activities.
        </p>
      </div>

      {/* Pathway Tabs */}
      <div className="grid grid-cols-4 gap-1.5 rounded-xl bg-light-surface-container p-1">
        {pathways.map((p) => {
          const Icon = p.icon;
          const isActive = activeTab === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveTab(p.id)}
              className={`flex flex-col items-center gap-1 rounded-lg py-2 text-[11px] font-medium transition ${
                isActive
                  ? 'bg-light-surface-container-lowest text-light-primary shadow-xs font-semibold'
                  : 'text-light-on-surface-variant'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{p.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Activity Card */}
      <section className="rounded-xl bg-light-surface-container-lowest p-5 shadow-xs ring-1 ring-light-outline-variant/40 space-y-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-light-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-light-primary">
            {current.label} Pathway
          </span>
          <Volume2 className="h-4 w-4 text-light-primary" />
        </div>

        <h2 className="font-headline text-lg font-semibold text-light-on-surface">
          {current.activity}
        </h2>

        <p className="text-xs leading-relaxed text-light-on-surface-variant">
          Practice for 5 minutes together. Encourage your child to say the sound aloud while looking at and tracing the letters.
        </p>

        <button
          type="button"
          onClick={() => toggleComplete(current.id)}
          className={`flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-semibold transition ${
            completed.includes(current.id)
              ? 'bg-success text-on-success'
              : 'bg-light-primary text-light-on-primary'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>
            {completed.includes(current.id)
              ? 'Completed Today!'
              : 'Mark Activity Complete'}
          </span>
        </button>
      </section>
    </div>
  );
};
