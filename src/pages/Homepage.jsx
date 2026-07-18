import React from 'react';
import Herosection from '../components/homepageComponents/Herosection';
import AboutSection from '../components/homepageComponents/AboutSection';
import VideoSection2 from '../components/homepageComponents/VideoSection2';
import WhyChooseUs from '../components/homepageComponents/WhyChooseUs';
import WeOfferSection from '../components/homepageComponents/WeOfferSection';
import BrandsSection from '../components/homepageComponents/BrandsSection';
import IndustriesSection from '../components/homepageComponents/IndustriesSection';


const Homepage = () => {
    return (
        <div className="w-full min-h-screen">
            <Herosection />
            <AboutSection />
            <VideoSection2 />
            <WeOfferSection />
            <WhyChooseUs />
            <IndustriesSection />
        
            <BrandsSection />
        </div>
    );
};

export default Homepage;