import React from 'react';
import FourPointStar from './FourPointStar';
import handHouseImg from '../assets/hand-house.png';

const OurJourney: React.FC = () => {
    return (
        <section className="py-[60px] px-10 bg-bg-dark text-text-primary w-full max-sm:px-5 max-sm:py-10">
            <div className="grid grid-cols-2 gap-[60px] max-w-[1400px] mx-auto items-center max-md:grid-cols-1 max-md:gap-10">
                {/* Left Content */}
                <div className="flex flex-col gap-6">
                    <div className="flex gap-1 -mb-2.5">
                        <FourPointStar className="-ml-2" />
                    </div>

                    <h2 className="text-5xl font-bold m-0 leading-[1.2] max-sm:text-4xl">Our Journey</h2>

                    <p className="text-text-secondary leading-relaxed text-base mb-5">
                        Our story is one of continuous growth and evolution. We started as a small team with big
                        dreams, determined to create a real estate platform that transcended the ordinary. Over the
                        years, we've expanded our reach, forged valuable partnerships, and gained the trust of
                        countless clients.
                    </p>

                    <div className="grid grid-cols-3 gap-4 mt-5 max-sm:grid-cols-1">
                        <div className="bg-white/5 border border-white/10 p-6 rounded-xl flex flex-col gap-2 text-left">
                            <div className="text-[32px] font-bold text-text-primary">200+</div>
                            <div className="text-sm text-text-secondary">Happy Customers</div>
                        </div>
                        <div className="bg-white/5 border border-white/10 p-6 rounded-xl flex flex-col gap-2 text-left">
                            <div className="text-[32px] font-bold text-text-primary">10k+</div>
                            <div className="text-sm text-text-secondary">Properties For Clients</div>
                        </div>
                        <div className="bg-white/5 border border-white/10 p-6 rounded-xl flex flex-col gap-2 text-left">
                            <div className="text-[32px] font-bold text-text-primary">16+</div>
                            <div className="text-sm text-text-secondary">Years of Experience</div>
                        </div>
                    </div>
                </div>

                {/* Right Image */}
                <div
                    className="w-full h-full min-h-[400px] rounded-[20px] overflow-hidden relative border border-white/5 bg-[#1A1A1A] max-md:min-h-[300px]"
                    style={{
                        backgroundImage: 'repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.03) 0px, rgba(255, 255, 255, 0.03) 1px, transparent 1px, transparent 20px)'
                    }}
                >
                    {/* Placeholder for the design image */}
                    <div className="w-full h-full relative">
                        <img
                            src={handHouseImg}
                            alt="Hand holding a model house"
                            className="w-full h-full object-cover block"
                        />
                        <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-transparent to-black/40"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OurJourney;
