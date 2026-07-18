import React from 'react';
import { ArrowRight } from 'lucide-react';
import { servicepageimg2 } from '../../assets/images';

const SustainabilityGoalsSection = () => {
  return (
    <section className="w-full bg-white px-0 py-0 font-montserrat">
      <div className="relative isolate min-h-[200px] w-full overflow-hidden sm:min-h-[240px] lg:min-h-[280px]">
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${servicepageimg2})` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 -z-10 bg-[#07101f]/65" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/45 via-black/20 to-black/25" aria-hidden="true" />

        <div className="mx-auto flex min-h-[200px] w-full max-w-[1480px] flex-col justify-center gap-6 px-4 py-8 text-white sm:min-h-[240px] sm:px-8 md:px-12 lg:min-h-[280px] lg:flex-row lg:items-center lg:justify-between lg:px-16 xl:px-20">
          <div className="max-w-3xl">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-white sm:text-xs lg:text-sm">
              Delivering Innovation
            </p>
            <div className="mt-2 sm:mt-3">
              <h2 className="whitespace-nowrap text-[clamp(1.5rem,4vw,2.75rem)] font-extrabold uppercase leading-[1.05] tracking-[0.08em] text-white">
                Sustainability{' '}
                <span className="relative inline-block">
                  Goals
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-white sm:-bottom-2 sm:h-[3px]" />
                </span>
              </h2>
            </div>
            <p className="mt-3 max-w-2xl text-xs font-semibold leading-6 text-white sm:mt-4 sm:text-sm lg:text-base">
              We are focused on building a long-term, sustainable business.
            </p>
          </div>

          <a
            href="#"
            className="inline-flex min-h-12 w-full max-w-[280px] items-center justify-center gap-2 bg-white px-6 text-xs font-extrabold uppercase tracking-[0.14em] text-black transition-colors duration-300 hover:bg-[#e60000] hover:text-white sm:w-auto sm:min-w-[240px] sm:text-sm lg:min-h-[56px] lg:min-w-[280px]"
          >
            Contact Us Today
            <ArrowRight className="h-4 w-4" strokeWidth={3} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default SustainabilityGoalsSection;
