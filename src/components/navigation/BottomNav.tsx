import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Target, BookOpenCheck, MessageSquare, User } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', path: '/', icon: Home },
  { id: 'iep', label: 'IEP', path: '/iep', icon: Target },
  { id: 'practice', label: 'Practice', path: '/practice', icon: BookOpenCheck },
  { id: 'messages', label: 'Messages', path: '/messages', icon: MessageSquare },
  { id: 'profile', label: 'Profile', path: '/profile', icon: User },
];

export const BottomNav: React.FC = () => {
  return (
    <nav
      aria-label="Primary Bottom Navigation"
      className="sticky bottom-0 z-20 border-t border-light-outline-variant/40 bg-light-surface-container-lowest/95 px-2 pb-[env(safe-area-inset-bottom,6px)] pt-1.5 backdrop-blur-md"
    >
      <ul className="flex items-center justify-around">
        {NAV_ITEMS.map((item) => {
          const IconComponent = item.icon;
          return (
            <li key={item.id} className="flex-1">
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium transition-all ${
                    isActive
                      ? 'text-light-primary font-semibold'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div
                      className={`flex h-7 w-11 items-center justify-center rounded-full transition-colors ${
                        isActive
                          ? 'bg-light-primary/12 text-light-primary'
                          : 'bg-transparent'
                      }`}
                    >
                      <IconComponent className="h-[18px] w-[18px]" />
                    </div>
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
