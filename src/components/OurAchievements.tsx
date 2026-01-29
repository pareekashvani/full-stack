import React from 'react';
import FourPointStar from './FourPointStar';

const OurAchievements: React.FC = () => {
    return (
        <section className="py-[60px] px-10 bg-bg-dark text-text-primary w-full max-sm:px-5 max-sm:py-10">
            <div className="max-w-[1400px] mx-auto">
                <div className="flex flex-col gap-5 mb-[50px] text-left">
                    <div className="flex gap-1 -mb-2.5">
                        <FourPointStar className="-ml-2" />
                    </div>

                    <h2 className="text-5xl font-bold m-0 leading-[1.2] max-sm:text-4xl">Our Achievements</h2>

                    <p className="text-text-secondary leading-relaxed text-base max-w-[800px] max-lg:max-w-full">
                        Our story is one of continuous growth and evolution. We started as a small team with big
                        dreams, determined to create a real estate platform that transcended the ordinary.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-3 gap-[30px] max-lg:grid-cols-1">
                    {/* Card 1 */}
                    <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-10 flex flex-col gap-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                        <h3 className="text-2xl font-semibold m-0 text-text-primary">3+ Years of Excellence</h3>
                        <p className="text-base text-text-secondary leading-relaxed">
                            With over 3 years in the industry, we've amassed a wealth of knowledge and
                            experience, becoming a go-to resource for all things real estate.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-10 flex flex-col gap-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                        <h3 className="text-2xl font-semibold m-0 text-text-primary">Happy Clients</h3>
                        <p className="text-base text-text-secondary leading-relaxed">
                            Our greatest achievement is the satisfaction of our clients. Their success stories
                            fuel our passion for what we do.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-10 flex flex-col gap-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                        <h3 className="text-2xl font-semibold m-0 text-text-primary">Industry Recognition</h3>
                        <p className="text-base text-text-secondary leading-relaxed">
                            We've earned the respect of our peers and industry leaders, with accolades and
                            awards that reflect our commitment to excellence.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OurAchievements;
