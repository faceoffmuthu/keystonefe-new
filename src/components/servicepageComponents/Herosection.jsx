import React from 'react';
import { Link } from 'react-router-dom';
import { serviceherosection } from '../../assets/images';
import { ArrowRight } from "lucide-react";

const Herosection = () => {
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
          Our Services
        </h1>

        <p className="mt-5 max-w-4xl text-base font-medium leading-8 sm:text-lg md:text-xl md:leading-9">
          We set the discipline that applies engineering, physics, engineering
          mathematics, and materials science principles to design, analyze,
          manufacture, and maintain mechanical systems.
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
          <span>Our Services</span>
        </nav>
      </div>
    </section>
  );
};

export default Herosection;


