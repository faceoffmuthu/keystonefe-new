import React from 'react';
import Herosection from '../components/servicepageComponents/Herosection';
import ServicesSection from '../components/servicepageComponents/ServicesSection';
import LatestProjectsSection from '../components/servicepageComponents/LatestProjectsSection';
import SustainabilityGoalsSection from '../components/servicepageComponents/SustainabilityGoalsSection';
import TestimonialsSection from '../components/servicepageComponents/TestimonialsSection';

const Servicepage = () => {
  return (
    <div className="w-full min-h-screen bg-white">
      <Herosection />
      <ServicesSection />
      <LatestProjectsSection />
      <SustainabilityGoalsSection />
      <TestimonialsSection />
    </div>
  );
};

export default Servicepage;


