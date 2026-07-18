import React from 'react';
import { herosectionvideo } from '../../assets/images';

const Herosection = () => {
    return (
        <div className="relative w-full h-[60vh] md:h-[80vh] lg:h-[calc(85vh)] overflow-hidden font-montserrat flex flex-col justify-end pb-12 sm:pb-20 lg:pb-24">
            {/* Background Video */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute top-0 left-0 w-full h-full object-cover z-0"
            >
                <source src={herosectionvideo} type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            {/* Subtle Overlay to ensure text readability */}
            <div className="absolute top-0 left-0 w-full h-full bg-black/30 z-10 pointer-events-none"></div>

            {/* Scroll Down Indicator */}
            <div className="relative z-20 w-full flex flex-col items-center justify-end text-white opacity-80 hover:opacity-100 transition-opacity cursor-pointer">
                <svg
                    className="w-8 h-8 mb-2 animate-bounce"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                </svg>
                <span className="text-base font-light tracking-widest uppercase">Scroll Down</span>
            </div>
        </div>
    );
};

export default Herosection;