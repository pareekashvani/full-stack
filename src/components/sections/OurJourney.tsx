import { type FC, memo } from 'react';
import SectionHeader from '../common/SectionHeader';
import handHouseImg from '../../assets/hand-house.png';
import { JOURNEY_STATS } from '../../data';

const OurJourney: FC = () => {
    return (
        <section className="py-section px-10 bg-bg-dark text-text-primary w-full max-sm:px-5 max-sm:py-10">
            <div className="grid grid-cols-2 gap-section max-w-[1400px] mx-auto items-center max-md:grid-cols-1 max-md:gap-10">
                {/* Left Content */}
                <div className="flex flex-col gap-6">
                    <SectionHeader
                        title="Our Journey"
                        description="Our story is one of continuous growth and evolution. We started as a small team with big dreams, determined to create a real estate platform that transcended the ordinary. Over the years, we've expanded our reach, forged valuable partnerships, and gained the trust of countless clients."
                        className="mb-0"
                    />

                    <div className="grid grid-cols-3 gap-4 mt-5 max-sm:grid-cols-1">
                        {JOURNEY_STATS.map((stat) => (
                            <div key={stat.id} className="bg-white/5 border border-white/10 p-6 rounded-xl flex flex-col gap-2 text-left">
                                <div className="text-stat font-bold text-text-primary">{stat.value}</div>
                                <div className="text-sm text-text-secondary">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Image */}
                <div
                    className="w-full h-full min-h-[400px] rounded-[20px] overflow-hidden relative border border-white/5 bg-bg-card max-md:min-h-[300px] bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_1px,transparent_1px,transparent_20px)]"
                >
                    {/* Placeholder for the design image */}
                    <div className="w-full h-full relative">
                        <img
                            src={handHouseImg}
                            alt="Hand holding a model house"
                            loading="lazy"
                            className="w-full h-full object-cover block"
                        />
                        <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-transparent to-black/40"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default memo(OurJourney);
