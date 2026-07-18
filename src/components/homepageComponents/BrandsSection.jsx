import React from 'react';
import {
    BrandAachiMasalaImage,
    BrandAdnaAutomation,
    BrandAppliedControls,
    BrandISCAtselgi,
    BrandIAutoPrint,
    BrandECISys,
    BrandEfficaAutomation,
    BrandFasco,
    BrandFHSNS,
    BrandJanatics,
    BrandLPT,
    BrandLGB,
    BrandMAG,
    BrandMAK,
    BrandMegawin,
    BrandPinnacle,
    BrandPrintronics,
    BrandPropel,
    BrandRegrow,
    BrandTextro,
    BrandDEGSON,
    BrandSIEMENS,
    BrandLAPP,
    BrandPhoenix,
    BrandOMRON,
    BrandRittal,
    BrandSMC,
    BrandTrinity,
    BrandSMISEN,
    BrandBaumer
} from '../../assets/brands';

const allBrands = [
    BrandAachiMasalaImage, BrandAdnaAutomation, BrandAppliedControls, BrandISCAtselgi, 
    BrandIAutoPrint, BrandECISys, BrandEfficaAutomation, BrandFasco, BrandFHSNS, 
    BrandJanatics, BrandLPT, BrandLGB, BrandMAG, BrandMAK, BrandMegawin, 
    BrandPinnacle, BrandPrintronics, BrandPropel, BrandRegrow, BrandTextro, 
    BrandDEGSON, BrandSIEMENS, BrandLAPP, BrandPhoenix, BrandOMRON, 
    BrandRittal, BrandSMC, BrandTrinity, BrandSMISEN, BrandBaumer
];

const BrandsSection = () => {
    // split into 4 rows
    const rows = [
        allBrands.slice(0, 8),
        allBrands.slice(8, 16),
        allBrands.slice(16, 24),
        // Duplicate some from the beginning to make the last row have 8 items for consistency
        [...allBrands.slice(24, 30), allBrands[0], allBrands[1]] 
    ];

    return (
        <section className="w-full bg-white py-16 md:py-24 overflow-hidden relative font-montserrat">
            {/* Subtle background pattern could go here */}
            
            <div className="text-center mb-16 relative z-10">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-black tracking-wide leading-tight">
                    Our Trusted<br/> Worldwide Suppliers
                </h2>
            </div>
            
            <div className="w-full max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
                <div className="w-full flex flex-col bg-white shadow-sm border-t border-l border-gray-100">
                    {rows.map((rowLogos, index) => {
                        const isEven = index % 2 === 0;
                        const animationClass = isEven ? 'animate-marquee-left' : 'animate-marquee-right';
                        
                        return (
                            <div key={index} className="flex overflow-hidden relative w-full h-28 sm:h-32 lg:h-36 border-b border-gray-100">
                                <div className={`flex w-max absolute top-0 left-0 h-full ${animationClass} hover:[animation-play-state:paused]`}>
                                    {/* First Set */}
                                    <div className="flex">
                                        {rowLogos.map((logo, i) => (
                                            <div key={`set1-${i}`} className="flex-shrink-0 w-36 sm:w-48 lg:w-56 flex justify-center items-center px-4 sm:px-6 lg:px-8 border-r border-gray-100 h-full">
                                                <img src={logo} alt="Brand Logo" className="max-h-16 sm:max-h-20 lg:max-h-24 max-w-full object-contain mix-blend-multiply opacity-90 hover:opacity-100 transition-opacity" />
                                            </div>
                                        ))}
                                    </div>
                                    {/* Second Set (Duplicate for smooth infinite scroll) */}
                                    <div className="flex">
                                        {rowLogos.map((logo, i) => (
                                            <div key={`set2-${i}`} className="flex-shrink-0 w-36 sm:w-48 lg:w-56 flex justify-center items-center px-4 sm:px-6 lg:px-8 border-r border-gray-100 h-full">
                                                <img src={logo} alt="Brand Logo clone" className="max-h-16 sm:max-h-20 lg:max-h-24 max-w-full object-contain mix-blend-multiply opacity-90 hover:opacity-100 transition-opacity" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default BrandsSection;
