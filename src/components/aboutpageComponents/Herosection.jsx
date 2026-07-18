import React from 'react';
import { aboutherosection } from '../../assets/images';

const Herosection = () => {
    return (
        <section className="relative w-full h-[35vh] md:h-[45vh] lg:h-[50vh] flex items-center justify-center overflow-hidden font-montserrat">
            {/* Background Image */}
            <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${aboutherosection})` }}
            >
                {/* Dark overlay to make the text pop */}
                <div className="absolute inset-0 bg-black/40"></div>
            </div>
            
            {/* Text Content */}
            <div className="relative z-10 text-center px-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-widest uppercase drop-shadow-md">
                    About Us
                </h1>
                <div className="w-24 h-1 bg-[#dcb556] mx-auto mt-6 rounded-full shadow-lg"></div>
            </div>
        </section>
    );
};

export default Herosection;