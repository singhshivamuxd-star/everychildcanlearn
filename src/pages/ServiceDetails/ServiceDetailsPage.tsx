import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, MessageCircle, Sparkles, Users } from 'lucide-react';
import { SERVICES_DATA } from '../../data/services';

export const ServiceDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const service = SERVICES_DATA.find((s) => s.id === id);

  if (!service) {
    return (
      <div className="screen-enter flex flex-col items-center justify-center px-6 py-16 text-center">
        <p className="font-heading text-lg font-bold text-charcoal">
          Service not found
        </p>
        <button
          type="button"
          onClick={() => navigate('/services')}
          className="mt-4 rounded-full bg-sage px-5 py-2 text-xs font-bold text-white"
        >
          Back to Services
        </button>
      </div>
    );
  }

  return (
    <div className="screen-enter space-y-5 px-4 py-4 pb-8">
      <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-sage-light/80">
        <span className="inline-flex items-center gap-1 rounded-full bg-sage-light px-2.5 py-0.5 text-[11px] font-semibold text-sage-dark">
          <Sparkles className="h-3 w-3" />
          Tutoring & Support
        </span>
        <h1 className="mt-2 font-heading text-xl font-extrabold text-charcoal">
          {service.title}
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-charcoal-muted">
          {service.fullDesc}
        </p>
      </div>

      {/* Key Focus Areas */}
      <section className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-sage-light/80">
        <h2 className="font-heading text-sm font-extrabold text-charcoal">
          What We Focus On
        </h2>
        <ul className="mt-3 space-y-2">
          {service.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage-dark" />
              <span className="text-xs text-charcoal">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Who It Helps */}
      <section className="rounded-3xl bg-peach-light p-4 ring-1 ring-peach">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-charcoal" />
          <h2 className="font-heading text-sm font-extrabold text-charcoal">
            Who It Helps
          </h2>
        </div>
        <ul className="mt-2.5 space-y-1.5">
          {service.whoItHelps.map((who) => (
            <li key={who} className="text-xs text-charcoal-muted">
              • {who}
            </li>
          ))}
        </ul>
      </section>

      {/* Approach */}
      <section className="rounded-3xl bg-yellow-light p-4 ring-1 ring-yellow">
        <h2 className="font-heading text-sm font-extrabold text-charcoal">
          Our Approach
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
          {service.approach}
        </p>
      </section>

      {/* Contact for Consultation CTA */}
      <button
        type="button"
        onClick={() => navigate('/contact')}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-sage py-3.5 text-xs font-bold text-white shadow-sm transition hover:bg-sage-dark active:scale-[0.98]"
      >
        <MessageCircle className="h-4 w-4" />
        <span>Contact for Consultation</span>
      </button>
    </div>
  );
};
