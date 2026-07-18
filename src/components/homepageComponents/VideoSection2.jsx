import React from 'react';
import { homepagevideo2 } from '../../assets/images';

const VideoSection2 = () => {
    return (
        <section className="w-full py-12 md:py-20 flex justify-center items-center">
            <video
                autoPlay
                muted
                playsInline
                className="w-full md:w-[85%] lg:w-[75%] max-h-[85vh] object-contain"
            >
                <source src={homepagevideo2} type="video/mp4" />
                Your browser does not support the video tag.
            </video>
        </section>
    );
};

export default VideoSection2;
