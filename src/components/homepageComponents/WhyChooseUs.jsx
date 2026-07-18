import React from 'react';

const WhyChooseUs = () => {
  return (
    <section className="w-full bg-white text-black py-16 md:py-24 px-4 font-montserrat">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-center text-[#dcb556] mb-16 tracking-wide">
          Why Choose Om Electronic?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0 relative">
          
          {/* Vertical Divider (Desktop Only) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 transform -translate-x-1/2"></div>

          {/* Item 1 - Top Left */}
          <div className="md:pr-12 md:pb-12">
            <div className="border-l-[3px] border-[#dcb556] pl-4 py-1 text-[#4a4a4a] text-sm md:text-base leading-relaxed">
              As an authorized semiconductor distributor, we ensure benchmark compliance.
            </div>
            {/* Horizontal Line Mobile/Desktop */}
            <hr className="mt-8 md:mt-12 border-gray-200" />
          </div>

          {/* Item 2 - Top Right */}
          <div className="md:pl-12 md:pb-12">
            <div className="border-l-[3px] border-[#dcb556] pl-4 py-1 text-[#4a4a4a] text-sm md:text-base leading-relaxed">
              We are a reputed semiconductor supplier known for quality and authenticity.
            </div>
            <hr className="mt-8 md:mt-12 border-gray-200" />
          </div>

          {/* Item 3 - Bottom Left */}
          <div className="md:pr-12 md:pt-12">
            <div className="border-l-[3px] border-[#dcb556] pl-4 py-1 text-[#4a4a4a] text-sm md:text-base leading-relaxed">
              We act as a dependable semiconductor distributor offering timely and fast delivery.
            </div>
            {/* Horizontal line for mobile only */}
            <hr className="mt-8 border-gray-200 md:hidden" />
          </div>

          {/* Item 4 - Bottom Right */}
          <div className="md:pl-12 md:pt-12">
            <div className="border-l-[3px] border-[#dcb556] pl-4 py-1 text-[#4a4a4a] text-sm md:text-base leading-relaxed">
              Our expertise lies in sourcing hardtofind components making us your go-to authorized semiconductor distributor and trusted semiconductor distributor.
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
