import React from 'react';
import { homepageimg1 } from '../../assets/images';

const WeOfferSection = () => {
  return (
    <section 
      className="relative w-full py-24 md:py-32 lg:py-40 bg-cover bg-center bg-no-repeat font-montserrat"
      style={{ backgroundImage: `url(${homepageimg1})` }}
    >
      {/* Dark gradient overlay to ensure text readability on the left */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-transparent"></div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="max-w-3xl">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#dcb556] mb-6">
            We Offer
          </h2>
          <p className="text-white text-sm md:text-[15px] leading-loose tracking-wide opacity-90">
            We offer everything from power management ICs to connectors, as India's best authorized semiconductor distributor. As a trusted semiconductor supplier, we serve multiple industries in diverse sectors. For quality and authentic products, connect with us today –your reliable semiconductor distributor.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WeOfferSection;
