import React from 'react';

const AboutSection = () => {
  return (
    <section className="w-full bg-white text-black py-16 md:py-24 px-6 font-montserrat">
      <div className="max-w-[1000px] mx-auto text-center space-y-6">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium mb-8">
          Empowering Businesses with<br className="hidden md:block"/> Innovative Solutions
        </h2>
        
        <p className="text-[#4a4a4a] text-sm md:text-[15px] leading-loose">
          Om Electronic Corporation is a leading semiconductor distributor, providing a wide range of electronic components to industries globally. As a trusted semiconductor supplier, we offer top quality parts including ICs, passive components, sensors, and connectors, among others. We take pride in being an authorized semiconductor distributor, ensuring that every component we supply is authentic.
        </p>

        <p className="text-[#4a4a4a] text-sm md:text-[15px] leading-loose">
          With over five decades of industry experience, Om Electronic Corporation has grown into a top semiconductor supplier. Our role as an authorized semiconductor distributor ensures you get genuine products every time.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12">
          <div className="flex flex-col items-center space-y-1">
            <span className="text-4xl md:text-5xl font-bold text-[#dcb556]">5K+</span>
            <span className="text-xs md:text-sm tracking-wider uppercase text-gray-600 font-medium">PRODUCTS</span>
          </div>
          <div className="flex flex-col items-center space-y-1">
            <span className="text-4xl md:text-5xl font-bold text-[#dcb556]">60+</span>
            <span className="text-xs md:text-sm tracking-wider uppercase text-gray-600 font-medium">SUPPLIERS</span>
          </div>
          <div className="flex flex-col items-center space-y-1">
            <span className="text-4xl md:text-5xl font-bold text-[#dcb556]">1K+</span>
            <span className="text-xs md:text-sm tracking-wider uppercase text-gray-600 font-medium">CUSTOMERS</span>
          </div>
          <div className="flex flex-col items-center space-y-1">
            <span className="text-4xl md:text-5xl font-bold text-[#dcb556]">10+</span>
            <span className="text-xs md:text-sm tracking-wider uppercase text-gray-600 font-medium">INDUSTRIES</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
