import React from 'react';
import { aboutpageimg2 } from '../../assets/images';

const AboutCompanySection = () => {
    return (
        <section 
            className="w-full py-16 md:py-24 bg-cover bg-center bg-no-repeat relative font-montserrat text-white"
            style={{ backgroundImage: `url(${aboutpageimg2})` }}
        >
            {/* Dark overlay for better text readability against the circuit background */}
            <div className="absolute inset-0 bg-black/60"></div>
            
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
                
                {/* Main Heading */}
                <h2 className="text-4xl md:text-5xl font-light text-[#dcb556] mb-8">
                    About Om Electronic Corporation
                </h2>
                
                {/* Content Block 1 */}
                <div className="mb-8">
                    <h3 className="text-xl md:text-2xl font-semibold mb-4 text-white">
                        Empowering Innovation with Precision and Reliability
                    </h3>
                    <p className="text-gray-300 leading-relaxed text-sm md:text-base mb-6">
                        Om Electronic Corporation is a leading distributor of semiconductors and electronic components online, headquartered in Mumbai, India. We are dedicated to fueling technological advancement with our exceptional range of highquality products and unparalleled service. With our deep industry knowledge and extensive network of worldclass manufacturers, we provide a comprehensive selection of electronic components that are both reliable and highperforming.
                    </p>
                    <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                        From our rigorous quality control processes to our expert support team, we ensure that every product we offer meets the highest standards. We pride ourselves on our prompt and accurate delivery, supported by a seamless logistics and supply chain network. Rooted in Mumbai, India and connected globally, Om Electronic Corporation blends local expertise with an expansive network to deliver the most advanced and effective technology solutions. We are more than just suppliers; we are your partners in innovation and success.
                    </p>
                </div>
                
                {/* Content Block 2 */}
                <div>
                    <h3 className="text-xl md:text-2xl font-semibold mb-4 text-white">
                        A Legacy of Over Five Decades
                    </h3>
                    <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                        Established in 1978, Om Electronic Corporation is one of the leading and fastestgrowing electronic components supplier in India. Our founder, Mr. Mahesh Katira, laid the foundation of this organisation with a commitment to offering the broadest selection of electronic components across various industries.
                    </p>
                </div>
                
            </div>
        </section>
    );
};

export default AboutCompanySection;
