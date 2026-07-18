import React from 'react';
import Herosection from '../components/aboutpageComponents/Herosection';
import FounderSection from '../components/aboutpageComponents/FounderSection';
import AboutCompanySection from '../components/aboutpageComponents/AboutCompanySection';
import StrengthsSection from '../components/aboutpageComponents/StrengthsSection';

const Aboutpage = () => {
  return (
    <div className="w-full min-h-screen bg-gray-50">
      <Herosection />
      <FounderSection />
      <AboutCompanySection />
      <StrengthsSection />
    </div>
  )
}

export default Aboutpage;