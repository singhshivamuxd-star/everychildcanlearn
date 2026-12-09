import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, ChevronRight, CheckCircle2, TrendingUp } from 'lucide-react';

export const IepTrackerPage: React.FC = () => {
  const navigate = useNavigate();

  const goals = [
    {
      id: 'phonemic-decoding',
      title: 'Phonemic Decoding & Blends',
      category: 'Reading • Orton-Gillingham',
      progress: 78,
      status: 'On Track',
      target: '85% accuracy on CVCe & digraphs',
    },
    {
      id: 'written-expression',
      title: 'Structured Paragraph Writing',
      category: 'Writing • Encoding',
      progress: 64,
      status: 'In Progress',
      target: 'Topic sentence + 3 supporting details',
    },
    {
      id: 'math-fluency',
      title: 'Multi-Digit Addition & Regrouping',
      category: 'Math • Number Sense',
      progress: 85,
      status: 'Mastering',
      target: 'Solve 10/12 problems independently',
    },
  ];

  return (
    <div className="screen-enter space-y-5 px-4 py-4 pb-8">
      <div>
        <h1 className="font-headline text-2xl font-semibold text-light-on-surface">
          IEP Progress Tracker
        </h1>
        <p className="mt-1 text-xs text-light-on-surface-variant">
          Individualized Education Program goals & term milestones.
        </p>
      </div>

      {/* Summary Card */}
      <section className="rounded-xl bg-light-primary p-4 text-light-on-primary shadow-xs">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-white/80">Overall Term Progress</p>
            <p className="font-headline text-2xl font-semibold">76% Complete</p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15">
            <TrendingUp className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/20">
          <div className="h-full w-[76%] rounded-full bg-light-on-primary-container" />
        </div>
      </section>

      {/* Goals List */}
      <section className="space-y-3">
        <h2 className="font-headline text-base font-semibold text-light-on-surface">
          Active IEP Goals
        </h2>
        {goals.map((goal) => (
          <div
            key={goal.id}
            onClick={() => navigate('/iep/goal')}
            className="cursor-pointer rounded-xl bg-light-surface-container-lowest p-4 shadow-xs ring-1 ring-light-outline-variant/40 transition active:scale-[0.99]"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-medium text-light-primary">
                  {goal.category}
                </span>
                <h3 className="mt-0.5 font-title text-sm font-semibold text-light-on-surface">
                  {goal.title}
                </h3>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-light-outline" />
            </div>

            <p className="mt-1 text-xs text-light-on-surface-variant">
              Target: {goal.target}
            </p>

            <div className="mt-3 flex items-center justify-between text-[11px]">
              <span className="inline-flex items-center gap-1 font-medium text-success">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {goal.status}
              </span>
              <span className="font-mono font-semibold text-light-on-surface">
                {goal.progress}%
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-light-surface-container">
              <div
                className="h-full rounded-full bg-light-primary"
                style={{ width: `${goal.progress}%` }}
              />
            </div>
          </div>
        ))}
      </section>

      <button
        type="button"
        onClick={() => navigate('/iep/goal')}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-light-surface-container-low py-3 text-xs font-semibold text-light-primary ring-1 ring-light-outline-variant/60 transition active:scale-95"
      >
        <Target className="h-4 w-4" />
        <span>View Detailed Goal Breakdown</span>
      </button>
    </div>
  );
};
