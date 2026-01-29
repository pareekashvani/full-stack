import React from 'react';
import FourPointStar from './FourPointStar';

const EstateinExperience: React.FC = () => {
    const steps = [
        {
            step: 'Step 01',
            title: 'Discover a World of Possibilities',
            description: 'Your journey begins with exploring our carefully curated property listings. Use our intuitive search tools to filter properties based on your preferences, including location, type, size, and budget.'
        },
        {
            step: 'Step 02',
            title: 'Narrowing Down Your Choices',
            description: "Once you've found properties that catch your eye, save them to your account or make a shortlist. This allows you to compare and revisit your favorites as you make your decision."
        },
        {
            step: 'Step 03',
            title: 'Personalized Guidance',
            description: 'Have questions about a property or need more information? Our dedicated team of real estate experts is just a call or message away.'
        },
        {
            step: 'Step 04',
            title: 'See It for Yourself',
            description: "Arrange viewings of the properties you're interested in. We'll coordinate with the property owners and accompany you to ensure you get a firsthand look at your potential new home."
        },
        {
            step: 'Step 05',
            title: 'Making Informed Decisions',
            description: 'Before making an offer, our team will assist you with due diligence, including property inspections, legal checks, and market analysis. We want you to be fully informed and confident in your choice.'
        },
        {
            step: 'Step 06',
            title: 'Getting the Best Deal',
            description: "We'll help you negotiate the best terms and prepare your offer. Our goal is to secure the property at the right price and on favorable terms."
        }
    ];

    return (
        <section className="py-[60px] px-10 bg-bg-dark text-text-primary w-full max-sm:px-5 max-sm:py-10">
            <div className="max-w-[1400px] mx-auto">
                {/* Header */}
                <div className="flex flex-col gap-5 mb-[50px] text-left">
                    <div className="flex gap-1 -mb-2.5">
                        <FourPointStar className="-ml-2" />
                    </div>

                    <h2 className="text-5xl font-bold m-0 leading-[1.2] max-sm:text-4xl">Navigating the Estatein Experience</h2>

                    <p className="text-text-secondary leading-relaxed text-base max-w-[900px]">
                        At Estatein, we've designed a straightforward process to help you find and purchase your dream property with ease. Here's a step-by-step guide to how it all works.
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-3 gap-[30px] max-lg:grid-cols-2 max-md:grid-cols-1">
                    {steps.map((item, index) => (
                        <div key={index} className="bg-[#1A1A1A] border border-white/5 rounded-xl overflow-hidden flex flex-col relative shadow-[0_4px_20px_rgba(0,0,0,0.3)] bg-[linear-gradient(135deg,rgba(149,114,252,0.1)_0%,rgba(26,26,26,0)_30%),_#1A1A1A]">
                            <div className="absolute top-0 left-0 bottom-0 w-[2px] bg-gradient-to-b from-accent-purple to-transparent content-['']"></div>

                            <div className="p-[24px_30px] text-base text-text-primary border-b border-white/5 text-left">
                                {item.step}
                            </div>
                            <div className="p-[30px] flex flex-col gap-4 flex-1">
                                <h3 className="text-xl font-semibold m-0 text-text-primary">{item.title}</h3>
                                <p className="text-base text-text-secondary leading-relaxed">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EstateinExperience;
