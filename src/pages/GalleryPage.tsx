import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useInstitute } from '../context/InstituteContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

const GALLERY_CATEGORIES = [
  'All',
  'Campus',
  'Laboratories',
  'Events',
  'Workshops',
  'Sports',
  'Cultural Activities',
  'Student Activities',
] as const;

export const GalleryPage: React.FC = () => {
  const { data } = useInstitute();
  const [category, setCategory] = useState<string>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (category === 'All') return data.gallery;
    return data.gallery.filter((item) => item.category === category);
  }, [data.gallery, category]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filtered.length]);

  const activeItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <div className="bg-[#F8F9FB]">
      <PageHeader
        kicker="Campus Media Archive"
        title="Photo Gallery"
        subtitle="Explore Meghna Campus, laboratories, workshops, events, and student activities. Administrators can add or replace photographs with official institute photography anytime."
        breadcrumbs={[
          { label: 'Home', page: 'home' },
          { label: 'Campus Life' },
          { label: 'Gallery' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
        <div className="flex flex-wrap gap-2 pb-6 border-b border-slate-200 mb-10">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setLightboxIdx(null);
              }}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                category === cat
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
              No photographs uploaded under &ldquo;{category}&rdquo; yet.
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Add official images inside Admin Dashboard → Gallery.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden text-left hover:border-[#0F2544]/40 transition-colors cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-200">
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <p className="font-mono text-[11px] text-slate-500 tabular-nums">
                    {item.category} · {item.date}
                  </p>
                  <h2 className="mt-1 font-display text-lg font-medium text-[#0F2544]">
                    {item.title}
                  </h2>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Keyboard-Accessible Lightbox */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-[#081426]/92 flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#081426]/80 text-white flex items-center justify-center hover:bg-[#081426] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((prev) =>
                      prev === null ? 0 : (prev - 1 + filtered.length) % filtered.length,
                    )
                  }
                  aria-label="Previous photograph"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#081426]/75 text-white flex items-center justify-center hover:bg-[#081426] cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((prev) => (prev === null ? 0 : (prev + 1) % filtered.length))
                  }
                  aria-label="Next photograph"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#081426]/75 text-white flex items-center justify-center hover:bg-[#081426] cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="bg-slate-950 max-h-[72vh] flex items-center justify-center">
              <SafeImage
                src={activeItem.imageUrl}
                alt={activeItem.title}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-medium text-[#0F2544]">
                  {activeItem.title}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">{activeItem.caption}</p>
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                {(lightboxIdx ?? 0) + 1} / {filtered.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
