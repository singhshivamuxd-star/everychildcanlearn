import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, GraduationCap, Bell, X } from 'lucide-react';

export const TopHeader: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);

  const isNestedScreen =
    location.pathname === '/iep/goal' ||
    location.pathname === '/booking-confirmation';

  const notifications = [
    {
      id: 'n1',
      title: 'New Message from Ms. Piekut',
      desc: 'Practice flashcards for 5 minutes before Thursday.',
      time: '10m ago',
      route: '/messages',
    },
    {
      id: 'n2',
      title: 'IEP Goal Updated',
      desc: 'Phonemic Decoding & Blends reached 78% mastery.',
      time: '2h ago',
      route: '/iep',
    },
    {
      id: 'n3',
      title: 'Session Reminder',
      desc: 'One-on-One Tutoring • Thu, 4:00 PM',
      time: '1d ago',
      route: '/booking-confirmation',
    },
  ];

  const pageTitles: Record<string, { title: string; subtitle: string }> = {
    '/': { title: 'Tutoring & Booking', subtitle: 'North Vancouver, BC' },
    '/iep': { title: 'IEP Tracker', subtitle: 'Goals & Milestones' },
    '/iep/goal': { title: 'IEP Goal Detail', subtitle: 'Reading • Orton-Gillingham' },
    '/practice': { title: 'Multi-Sensory Practice', subtitle: 'Orton-Gillingham Home' },
    '/messages': { title: 'Messages', subtitle: 'Parent-Teacher Chat' },
    '/profile': { title: 'Tutor Profile', subtitle: 'Ms. Izabela Piekut, M.Ed' },
    '/booking-confirmation': { title: 'Booking & Intake', subtitle: 'Session Confirmation' },
  };

  const currentHeader = pageTitles[location.pathname] ?? {
    title: 'Every Child Can Learn',
    subtitle: 'North Vancouver, BC',
  };

  return (
    <header className="sticky top-0 z-20 border-b border-light-outline-variant/40 bg-light-background/95 px-4 py-3 backdrop-blur-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          {isNestedScreen ? (
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-light-surface-container-lowest text-light-on-surface shadow-xs ring-1 ring-light-outline-variant/50 transition active:scale-95"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          ) : (
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-light-primary text-light-on-primary shadow-xs">
              <GraduationCap className="h-5 w-5" />
            </div>
          )}
          <div
            onClick={() => navigate('/')}
            className="cursor-pointer leading-tight"
          >
            <p className="font-headline text-[15px] font-semibold tracking-tight text-light-on-surface">
              {currentHeader.title}
            </p>
            <p className="text-[11px] font-medium text-light-on-surface-variant">
              {currentHeader.subtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowNotifications((prev) => !prev)}
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-full bg-light-surface-container-low text-light-primary ring-1 ring-light-outline-variant/60 transition hover:bg-light-surface-container active:scale-95"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-light-secondary ring-2 ring-light-background" />
        </button>
      </div>

      {showNotifications && (
        <div className="mt-3 rounded-xl bg-light-surface-container-lowest p-3 shadow-md ring-1 ring-light-outline-variant/50 space-y-2">
          <div className="flex items-center justify-between border-b border-light-outline-variant/30 pb-1.5">
            <span className="font-headline text-xs font-semibold text-light-on-surface">
              Notifications
            </span>
            <button
              type="button"
              onClick={() => setShowNotifications(false)}
              aria-label="Close notifications"
              className="text-light-outline hover:text-light-on-surface"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => {
                setShowNotifications(false);
                navigate(n.route);
              }}
              className="cursor-pointer rounded-lg p-2 transition hover:bg-light-surface-container-low"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-light-on-surface">
                  {n.title}
                </p>
                <span className="text-[10px] text-light-outline">{n.time}</span>
              </div>
              <p className="mt-0.5 text-[11px] text-light-on-surface-variant">
                {n.desc}
              </p>
            </div>
          ))}
        </div>
      )}
    </header>
  );
};
