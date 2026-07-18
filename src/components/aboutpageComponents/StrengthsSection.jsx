import React from 'react';
import { 
    abouticon1, 
    abouticon2, 
    abouticon3, 
    abouticon4, 
    abouticon5, 
    abouticon6, 
    abouticon7 
} from '../../assets/images';

const strengths = [
    {
        icon: abouticon1,
        title: "Competitive Prices",
        desc: "Om Electronic Corporation, a trusted electronic components supplier, offers highly competitive prices for all your electronic components. Buy electronic components online from us and benefit from exceptional value and cost savings, ensuring you get the best deal."
    },
    {
        icon: abouticon2,
        title: "Just in Time Deliveries",
        desc: "As a reliable electronic components supplier, Om Electronic Corporation guarantees justintime deliveries to meet your project deadlines. Our efficient supply chain and logistics ensure that when you buy electronic components online, you receive them in time."
    },
    {
        icon: abouticon3,
        title: "Quality Assurance",
        desc: "Our commitment to quality assurance sets us apart as a top electronic component supplier in India. At Om Electronic Corporation, every electronic component is thoroughly inspected, providing you with reliable and top-notch products when you buy electronic components online."
    },
    {
        icon: abouticon4,
        title: "Industrial Electronics Supplier Role",
        desc: "As a prominent industrial electronics supplier, we cater to sectors such as automotive, medical, telecom, industrial automation, and beyond. We ensure that every component meets standards for industrial use and durability."
    },
    {
        icon: abouticon5,
        title: "Complete Kitting Solutions",
        desc: "Our complete kitting solutions streamline your procurement process, offering pre-assembled kits of electronic components. As a leading electronic component supplier, Om Electronic Corporation simplifies your supply chain, making it easier to source and use the components you need."
    },
    {
        icon: abouticon6,
        title: "BOM Optimization",
        desc: "Om Electronic Corporation provides BOM optimization services to enhance your bill of materials. By working with a trusted industrial electronics supplier, you ensure efficient sourcing and cost-effective solutions when buying electronic components online."
    },
    {
        icon: abouticon7,
        title: "Global Sourcing & CustomerCentric Support",
        desc: "Om Electronic Corporation, as a leading electronic component supplier, sources globally to provide quality, authenticity, and traceability. Whether you are looking to purchase electronic components online or require tailored industrial electronics solutions, we deliver exceptional service every time."
    }
];

const StrengthsSection = () => {
    return (
        <section className="w-full py-16 md:py-24 bg-[#f8f9fa] font-montserrat">
            <div className="max-w-[1500px] mx-auto px-6 md:px-12 xl:px-16">
                {/* Heading */}
                <h2 className="text-4xl md:text-5xl font-light text-[#dcb556] mb-12">
                    Our Strengths
                </h2>
                
                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-8">
                    {strengths.map((item, index) => (
                        <div 
                            key={index} 
                            className="bg-white p-8 hover:shadow-lg transition-shadow duration-300 flex flex-col"
                        >
                            {/* Icon Container */}
                            <div className="w-20 h-20 md:w-24 md:h-24 mb-6">
                                <img src={item.icon} alt={item.title} className="w-full h-full object-contain mix-blend-multiply" />
                            </div>
                            
                            {/* Card Content */}
                            <h3 className="text-lg font-semibold text-black mb-3">
                                {item.title}
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StrengthsSection;
