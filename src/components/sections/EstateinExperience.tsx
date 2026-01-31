import { type FC, memo } from 'react';
import SectionHeader from '../common/SectionHeader';
import Card from '../common/Card';
import { EXPERIENCE_STEPS } from '../../data';

const EstateinExperience: FC = () => {

    return (
        <section className="py-section px-10 bg-bg-dark text-text-primary w-full max-sm:px-5 max-sm:py-10">
            <div className="max-w-[1400px] mx-auto">
                {/* Header */}
                <SectionHeader
                    title="Navigating the Estatein Experience"
                    description="At Estatein, we've designed a straightforward process to help you find and purchase your dream property with ease. Here's a step-by-step guide to how it all works."
                />

                {/* Steps Grid */}
                <div className="grid grid-cols-3 gap-card-gap max-lg:grid-cols-2 max-md:grid-cols-1">
                    {EXPERIENCE_STEPS.map((item) => (
                        <Card key={item.id} variant="gradient" padding="none" className="overflow-hidden flex flex-col relative">
                            <div className="absolute top-0 left-0 bottom-0 w-[2px] bg-gradient-to-b from-accent-purple to-transparent content-['']"></div>

                            <div className="p-[24px_30px] text-base text-text-primary border-b border-white/5 text-left">
                                {item.step}
                            </div>
                            <div className="p-[30px] flex flex-col gap-4 flex-1">
                                <h3 className="text-xl font-semibold m-0 text-text-primary">{item.title}</h3>
                                <p className="text-base text-text-secondary leading-relaxed">{item.description}</p>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default memo(EstateinExperience);
