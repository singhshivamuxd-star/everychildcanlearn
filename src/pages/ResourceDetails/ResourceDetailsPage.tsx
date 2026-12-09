import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, Clock, MessageCircle } from 'lucide-react';
import { RESOURCES_DATA } from '../../data/resources';

export const ResourceDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const resource = RESOURCES_DATA.find((r) => r.id === id);

  if (!resource) {
    return (
      <div className="screen-enter flex flex-col items-center justify-center px-6 py-16 text-center">
        <p className="font-heading text-lg font-bold text-charcoal">
          Resource not found
        </p>
        <button
          type="button"
          onClick={() => navigate('/resources')}
          className="mt-4 rounded-full bg-sage px-5 py-2 text-xs font-bold text-white"
        >
          Back to Resources
        </button>
      </div>
    );
  }

  return (
    <div className="screen-enter space-y-5 px-4 py-4 pb-8">
      <article className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-sage-light/80 space-y-3">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-sage-light px-2.5 py-0.5 text-[10px] font-bold text-sage-dark">
            {resource.category}
          </span>
          <span className="flex items-center gap-1 text-[11px] text-charcoal-muted">
            <Clock className="h-3 w-3" />
            {resource.readTime}
          </span>
        </div>

        <h1 className="font-heading text-xl font-extrabold leading-snug text-charcoal">
          {resource.title}
        </h1>

        <div className="space-y-3 pt-1">
          {resource.content.map((para, index) => (
            <p
              key={index}
              className="text-xs leading-relaxed text-charcoal-muted"
            >
              {para}
            </p>
          ))}
        </div>
      </article>

      {/* Key Takeaways */}
      <section className="rounded-3xl bg-yellow-light p-4 ring-1 ring-yellow">
        <h2 className="font-heading text-sm font-extrabold text-charcoal">
          Key Takeaways
        </h2>
        <ul className="mt-2.5 space-y-2">
          {resource.keyTakeaways.map((point) => (
            <li key={point} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage-dark" />
              <span className="text-xs text-charcoal">{point}</span>
            </li>
          ))}
        </ul>
      </section>

      <button
        type="button"
        onClick={() => navigate('/contact')}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-sage py-3.5 text-xs font-bold text-white shadow-sm transition active:scale-[0.98]"
      >
        <MessageCircle className="h-4 w-4" />
        <span>Have Questions? Contact Ms. Izabela</span>
      </button>
    </div>
  );
};
