import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Clock, ChevronRight, Sparkles } from 'lucide-react';
import { RESOURCES_DATA, RESOURCE_CATEGORIES } from '../../data/resources';

export const ResourcesPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const featuredResource = RESOURCES_DATA.find((r) => r.isFeatured);
  const filteredResources = RESOURCES_DATA.filter((r) => {
    if (selectedCategory === 'All') return !r.isFeatured;
    return r.category === selectedCategory;
  });

  return (
    <div className="screen-enter space-y-5 px-4 py-4 pb-8">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-charcoal">
          Resource Library
        </h1>
        <p className="mt-1 text-xs text-charcoal-muted">
          Practical guides and articles to support your child’s learning at
          home and school.
        </p>
      </div>

      {/* Featured IEP Guide */}
      {featuredResource && (
        <section className="rounded-3xl bg-gradient-to-br from-peach-light to-yellow-light p-4 shadow-sm ring-1 ring-peach">
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-sage-dark shadow-xs">
            <Sparkles className="h-3 w-3" />
            Featured Parent Guide
          </span>
          <h2 className="mt-2 font-heading text-base font-extrabold text-charcoal">
            {featuredResource.title}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
            {featuredResource.shortDesc}
          </p>
          <div className="mt-3.5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate(`/resources/${featuredResource.id}`)}
              className="flex items-center gap-1.5 rounded-full bg-sage px-4 py-2 text-xs font-bold text-white shadow-sm transition active:scale-95"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Read Guide</span>
            </button>
          </div>
        </section>
      )}

      {/* Category Filter Pills */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {RESOURCE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedCategory === cat
                ? 'bg-sage text-white shadow-xs'
                : 'bg-white text-charcoal-muted ring-1 ring-sage-light'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Articles List */}
      <div className="space-y-3">
        {filteredResources.length === 0 ? (
          <div className="rounded-2xl bg-white p-6 text-center ring-1 ring-sage-light/80">
            <p className="text-xs text-charcoal-muted">
              More articles in "{selectedCategory}" coming soon.
            </p>
          </div>
        ) : (
          filteredResources.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/resources/${item.id}`)}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-sage-light/80 transition active:scale-[0.99]"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-sage-light px-2 py-0.5 text-[10px] font-semibold text-sage-dark">
                    {item.category}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-charcoal-muted">
                    <Clock className="h-3 w-3" />
                    {item.readTime}
                  </span>
                </div>
                <h3 className="font-heading text-sm font-extrabold text-charcoal">
                  {item.title}
                </h3>
                <p className="line-clamp-2 text-xs text-charcoal-muted">
                  {item.shortDesc}
                </p>
              </div>
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream text-charcoal-muted">
                <ChevronRight className="h-4 w-4" />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
