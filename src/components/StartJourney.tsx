import React from 'react';

const StartJourney: React.FC = () => {
    return (
        <section className="py-[60px] px-10 border-t border-b border-white/5 bg-[#141414] relative overflow-hidden w-full max-sm:px-5 max-sm:py-10">
            {/* Background Pattern */}
            <div
                className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
                style={{
                    backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}
            />

            {/* Gradient Overlay for aesthetic */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-transparent to-[#141414] pointer-events-none"></div>

            <div className="max-w-[1400px] mx-auto relative z-10 flex justify-between items-center gap-10 max-md:flex-col max-md:text-center max-md:gap-8">
                <div className="flex flex-col gap-4 max-w-[800px]">
                    <h2 className="text-4xl font-semibold text-text-primary m-0 leading-tight max-sm:text-3xl">
                        Start Your Real Estate Journey Today
                    </h2>
                    <p className="text-text-secondary text-base leading-relaxed">
                        Your dream property is just a click away. Whether you're looking for a new home, a strategic investment, or expert real estate advice, Estatein is here to assist you every step of the way. Take the first step towards your real estate goals and explore our available properties or get in touch with our team for personalized assistance.
                    </p>
                </div>

                <button className="bg-accent-purple text-white px-8 py-4 rounded-[10px] font-medium text-base hover:bg-[#7A52E0] transition-colors whitespace-nowrap box-border max-md:w-full">
                    Explore Properties
                </button>
            </div>
        </section>
    );
};

export default StartJourney;
