import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useInstitute } from '../context/InstituteContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export const FacilitiesPage: React.FC = () => {
  const { data } = useInstitute();

  return (
    <div className="bg-[#F8F9FB]">
      <PageHeader
        kicker="Meghna Campus Infrastructure"
        title="Infrastructure & Facilities"
        subtitle="Supporting technical engineering education with departmental laboratories, workshops, central library, seminar hall, sports grounds, and separate on-campus hostels."
        breadcrumbs={[
          { label: 'Home', page: 'home' },
          { label: 'Campus Life' },
          { label: 'Facilities' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-12">
        {data.facilities.map((facility, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <section
              key={facility.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div
                className={`lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-slate-200 ${
                  reversed ? 'lg:order-2' : ''
                }`}
              >
                <SafeImage
                  src={facility.imageUrl}
                  alt={facility.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                className={`lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center ${
                  reversed ? 'lg:order-1' : ''
                }`}
              >
                <p className="font-mono text-xs text-[#9E6E1B]">
                  {facility.category} · {facility.capacityOrSpec}
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#0F2544]">
                  {facility.title}
                </h2>
                <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
                  {facility.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {facility.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#9E6E1B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
