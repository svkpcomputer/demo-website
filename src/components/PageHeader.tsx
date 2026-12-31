import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useInstitute } from '../context/InstituteContext';
import type { RouteKey } from '../types/institute';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  kicker?: string;
  breadcrumbs: { label: string; page?: RouteKey; param?: string }[];
  action?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  kicker,
  breadcrumbs,
  action,
}) => {
  const { navigate } = useInstitute();

  return (
    <section className="bg-[#0F2544] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-6">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={`${crumb.label}-${idx}`}>
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
              {crumb.page ? (
                <button
                  type="button"
                  onClick={() => navigate(crumb.page!, crumb.param)}
                  className="hover:text-[#E6CFA0] transition-colors cursor-pointer"
                >
                  {crumb.label}
                </button>
              ) : (
                <span className="text-[#E6CFA0]">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            {kicker && (
              <p className="font-mono text-xs tracking-wide text-[#E6CFA0] mb-3">
                {kicker}
              </p>
            )}
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white leading-[1.12]">
              {title}
            </h1>
            <p className="mt-4 text-base lg:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>
    </section>
  );
};
