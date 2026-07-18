import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { serviceherosection } from '../../assets/images';
import { serviceDataMap } from '../../data/ServiceDetailsData';
import { ArrowRight } from "lucide-react";

const ServiceDetailsBanner = () => {
  const { id } = useParams();
  
  // Fallback to 'industrial-automation' if the id is not found
  const currentService = serviceDataMap[id] || serviceDataMap['industrial-automation'];
  
  // Use the first paragraph of the help section as the banner description
  const bannerDescription = currentService.data.content.help.paragraphs[0];
  const bannerTitle = currentService.title;

  return (
    <section className="relative flex min-h-[250px] w-full items-center justify-center overflow-hidden px-4 py-20 font-montserrat sm:min-h-[300px] sm:px-6 md:min-h-[350px] lg:min-h-[400px]">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${serviceherosection})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-cyan-950/55" aria-hidden="true" />
      <div className="absolute inset-0 bg-black/25" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center text-white">
        <h1 className="text-[clamp(2.5rem,8vw,4.75rem)] font-bold leading-tight tracking-wide">
          {bannerTitle}
        </h1>

        <p className="mt-5 max-w-4xl text-base font-medium leading-8 sm:text-lg md:text-xl md:leading-9">
          {bannerDescription}
        </p>

        <nav
          className="mt-10 flex flex-wrap items-center justify-center gap-2 bg-white/18 px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm sm:px-9 sm:text-sm"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="transition-colors hover:text-[#dcb556]">
            Home
          </Link>
          <span className="text-white/70" aria-hidden="true">
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <Link to="/services" className="transition-colors hover:text-[#dcb556]">
            Our Services
          </Link>
          <span className="text-white/70" aria-hidden="true">
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <span>{bannerTitle}</span>
        </nav>
      </div>
    </section>
  );
};

export default ServiceDetailsBanner;
