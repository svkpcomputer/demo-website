import React, { useMemo, useState } from 'react';
import { Calendar, MapPin, X } from 'lucide-react';
import { useInstitute } from '../context/InstituteContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import type { NewsEvent } from '../types/institute';

const CATEGORIES = [
  'All',
  'Latest News',
  'College Events',
  'Technical Activities',
  'Workshops',
  'Seminars',
  'Cultural Activities',
  'Sports Events',
  'Announcements',
] as const;

export const NewsEventsPage: React.FC = () => {
  const { data } = useInstitute();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeEvent, setActiveEvent] = useState<NewsEvent | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return data.newsEvents;
    return data.newsEvents.filter((item) => item.category === selectedCategory);
  }, [data.newsEvents, selectedCategory]);

  return (
    <div className="bg-[#F8F9FB]">
      <PageHeader
        kicker="Campus Updates & Activities"
        title="News & Events"
        subtitle="Stay informed about technical workshops, seminars, cultural programs, sports events, and official institutional announcements. Placeholder items can be edited directly via the Admin Dashboard."
        breadcrumbs={[
          { label: 'Home', page: 'home' },
          { label: 'Campus Life' },
          { label: 'News & Events' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 pb-6 border-b border-slate-200 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#0F2544] text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-[#0F2544]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
            <p className="text-sm font-medium text-[#0F2544]">
              No entries published under &ldquo;{selectedCategory}&rdquo; yet.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="mt-3 text-xs font-semibold text-[#9E6E1B] hover:underline cursor-pointer"
            >
              Show all news &amp; events
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((event) => (
              <article
                key={event.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-[#0F2544]/40 transition-colors"
              >
                <div className="aspect-[16/9] bg-slate-200">
                  <SafeImage
                    src={event.imageUrl}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {event.date}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{event.category}</span>
                    {event.isPlaceholder && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#9E6E1B]">Editable Placeholder</span>
                      </>
                    )}
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-medium text-[#0F2544] leading-snug">
                    {event.title}
                  </h2>
                  <p className="mt-2 text-xs text-slate-500 inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#9E6E1B]" /> {event.location}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">
                    {event.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveEvent(event)}
                    className="mt-5 pt-4 border-t border-slate-100 text-left text-sm font-semibold text-[#0F2544] hover:text-[#9E6E1B] cursor-pointer"
                  >
                    Read Full Details →
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {activeEvent && (
        <div
          className="fixed inset-0 z-50 bg-[#081426]/85 flex items-center justify-center p-4"
          onClick={() => setActiveEvent(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-slate-200">
              <SafeImage
                src={activeEvent.imageUrl}
                alt={activeEvent.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveEvent(null)}
                aria-label="Close event details"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#081426]/80 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs text-[#9E6E1B] tabular-nums">
                {activeEvent.date} · {activeEvent.category} · {activeEvent.location}
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium text-[#0F2544]">
                {activeEvent.title}
              </h3>
              <p className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {activeEvent.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
