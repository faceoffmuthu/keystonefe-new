import React from 'react';
import { aboutpageimg1 } from '../../assets/images';

const FounderSection = () => {
    return (
        <section className="w-full py-16 md:py-24 bg-white font-montserrat">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    
                    {/* Text Content (Left Side) */}
                    <div className="w-full lg:w-[65%] flex flex-col space-y-4 text-gray-700 leading-normal text-sm md:text-base">
                        <h2 className="text-4xl md:text-5xl font-light text-[#dcb556] mb-8">
                            About Our Founder
                        </h2>
                        
                        <p>
                            Om Electronic Corporation was founded in 1978 by Late Mr. Mahesh Katira, a true visionary and tech enthusiast with a profound passion for delivering the latest technologies.
                        </p>
                        
                        <p>
                            Mr. Katira's entrepreneurial spirit drove him to establish our company with a mission to make advanced semiconductor products readily available to businesses and innovators. His approach was characterized by a meticulous attention to detail and a strategic vision for the future of the industry.
                        </p>
                        
                        <p>
                            Under Mr. Katira's leadership, the company emerged as a trusted industrial electronics supplier known for its reliability, quality, and innovation in semiconductor distribution. He was deeply involved in every aspect of the business, from establishing relationships with top manufacturers to ensuring the highest standards of service for our clients. His dedication to excellence and his ability to foresee market trends laid a strong foundation for the company's growth and success.
                        </p>
                        
                        <p>
                            Mr. Mahesh Katira's vision and values remain the guiding light for our company. Today, we continue to honor his legacy by upholding the principles he instilled: innovation, excellence, and commitment to our clients. Our focus is on fostering technological advancements and enhancing our product offerings to meet the evolving needs of the semiconductor market. By maintaining the standards set by Mr. Katira, we ensure that every product and service we provide reflects his vision of quality and innovation. His influence continues to guide us as we navigate the ever-evolving landscape of the semiconductor distribution industry.
                        </p>
                    </div>

                    {/* Image (Right Side) */}
                    <div className="w-full lg:w-[35%] flex justify-center lg:justify-end mt-10 lg:mt-0">
                        <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] rounded-full overflow-hidden shadow-2xl border-4 border-white transform transition-transform duration-500 hover:scale-105">
                            <img 
                                src={aboutpageimg1} 
                                alt="Late Mr. Mahesh Katira - Founder" 
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                    
                </div>
            </div>
        </section>
    );
};

export default FounderSection;
