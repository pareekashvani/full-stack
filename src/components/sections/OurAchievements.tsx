import { type FC, memo } from 'react';
import SectionHeader from '../common/SectionHeader';
import Card from '../common/Card';
import { ACHIEVEMENTS } from '../../data';

const OurAchievements: FC = () => {
    return (
        <section className="py-section px-10 bg-bg-dark text-text-primary w-full max-sm:px-5 max-sm:py-10">
            <div className="max-w-[1400px] mx-auto">
                <SectionHeader
                    title="Our Achievements"
                    description="Our story is one of continuous growth and evolution. We started as a small team with big dreams, determined to create a real estate platform that transcended the ordinary."
                />

                {/* Cards Grid */}
                <div className="grid grid-cols-3 gap-card-gap max-lg:grid-cols-1">
                    {ACHIEVEMENTS.map((item) => (
                        <Card key={item.id} className="flex flex-col gap-5">
                            <h3 className="text-2xl font-semibold m-0 text-text-primary">{item.title}</h3>
                            <p className="text-base text-text-secondary leading-relaxed">
                                {item.description}
                            </p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default memo(OurAchievements);
