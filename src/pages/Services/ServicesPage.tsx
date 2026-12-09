import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  BookOpen,
  PenTool,
  Calculator,
  Users,
  ClipboardCheck,
  ChevronRight,
  CalendarHeart,
} from 'lucide-react';
import { SERVICES_DATA } from '../../data/services';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Sparkles,
  BookOpen,
  PenTool,
  Calculator,
  Users,
  ClipboardCheck,
};

const accentStyles = {
  sage: 'bg-sage-light text-sage-dark',
  peach: 'bg-peach-light text-charcoal',
  yellow: 'bg-yellow-light text-charcoal',
};

export const ServicesPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="screen-enter space-y-5 px-4 py-4 pb-8">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-charcoal">
          Our Services
        </h1>
        <p className="mt-1 text-xs text-charcoal-muted">
          Individualized, multisensory support tailored to your child’s unique
          learning profile.
        </p>
      </div>

      {/* Pricing Quick Banner */}
      <div
        onClick={() => navigate('/schedule')}
        className="flex cursor-pointer items-center justify-between rounded-2xl bg-sage p-4 text-white shadow-sm transition active:scale-[0.99]"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
            <CalendarHeart className="h-5 w-5" />
          </div>
          <div>
            <p className="font-heading text-sm font-extrabold">
              Rates & Scheduling Enquiry
            </p>
            <p className="text-[11px] text-white/90">
              1-on-1 ($60/hr) • Small Group ($30/hr)
            </p>
          </div>
        </div>
        <ChevronRight className="h-5 w-5" />
      </div>

      {/* Service Cards */}
      <div className="space-y-3">
        {SERVICES_DATA.map((service) => {
          const Icon = iconMap[service.iconName] || BookOpen;
          return (
            <div
              key={service.id}
              onClick={() => navigate(`/services/${service.id}`)}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-sage-light/80 transition hover:ring-sage active:scale-[0.99]"
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                    accentStyles[service.accentColor]
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-heading text-sm font-extrabold text-charcoal">
                    {service.title}
                  </h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-charcoal-muted">
                    {service.shortDesc}
                  </p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-charcoal-muted" />
            </div>
          );
        })}
      </div>
    </div>
  );
};
