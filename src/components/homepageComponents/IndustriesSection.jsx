import React from 'react';
import { 
    icon1, icon2, icon3, icon4, icon5, icon6, icon7, icon8, icon9, icon10, icon11, icon12, icon13 
} from '../../assets/icons';

const industries = [
    { name: 'Control Panel', icon: icon5 },
    { name: 'Automotive', icon: icon2 },
    { name: 'Telecom', icon: icon10 },
    { name: 'IoT', icon: icon6 },
    { name: 'Robotics', icon: icon1, highlight: true },
    { name: 'Consumer Electronics', icon: icon11 },
    { name: 'Power & Energy', icon: icon7 },
    { name: 'Oil & Gas', icon: icon12 },
    { name: 'Medical', icon: icon3 },
    { name: 'Railways', icon: icon8 },
    { name: 'Lighting', icon: icon13 },
    { name: 'Aerospace & Defense', icon: icon4 },
    { name: 'Industrial Automation', icon: icon9 },
];

const IndustriesSection = () => {
    return (
        <section className="w-full bg-[#f8f9fa] py-20 md:py-28 font-montserrat">
            <div className="text-center mb-20 px-4">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-black tracking-wide leading-tight">
                    Empowering Progress<br/>Across Industries
                </h2>
            </div>
            
            <div className="max-w-[1200px] mx-auto px-6">
                <div className="flex flex-wrap justify-center gap-x-8 gap-y-12 md:gap-x-12 md:gap-y-16">
                    {industries.map((item, index) => (
                        <div key={index} className="flex items-center space-x-4 w-[200px] sm:w-[220px]">
                            {/* Circle Badge */}
                            <div className="relative w-20 h-20 rounded-full bg-black flex items-center justify-center shadow-lg shrink-0 group hover:scale-105 transition-transform duration-300">
                                {/* Dashed border wrapper - Spinning infinitely */}
                                <div className="absolute inset-[4px] rounded-full border-[2px] border-dashed border-[#dcb556] animate-[spin_10s_linear_infinite]"></div>
                                
                                {/* Icon */}
                                <img 
                                    src={item.icon} 
                                    alt={item.name} 
                                    className="w-10 h-10 object-contain z-10"
                                />
                            </div>
                            
                            {/* Label */}
                            <span className={`text-sm md:text-[15px] font-medium leading-snug ${item.highlight ? 'text-[#dcb556]' : 'text-gray-800'}`}>
                                {item.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IndustriesSection;
