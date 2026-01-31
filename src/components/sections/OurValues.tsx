import { type FC, type ReactNode, memo } from 'react';
import SectionHeader from '../common/SectionHeader';
import { FaStar, FaGraduationCap, FaUserFriends } from 'react-icons/fa';
import { VALUES } from '../../data';

const OurValues: FC = () => {
    const iconMap: Record<string, ReactNode> = {
        star: <FaStar />,
        graduation: <FaGraduationCap />,
        users: <FaUserFriends />
    };

    return (
        <section className="py-section px-10 bg-bg-dark text-text-primary w-full max-sm:px-5 max-sm:py-10">
            <div className="grid grid-cols-[1fr_1.5fr] gap-20 max-w-[1400px] mx-auto items-center max-lg:grid-cols-1 max-lg:gap-10">
                {/* Left Content */}
                {/* Left Content */}
                <SectionHeader
                    title="Our Values"
                    description="Our story is one of continuous growth and evolution. We started as a small team with big dreams, determined to create a real estate platform that transcended the ordinary."
                    className="mb-0"
                />

                {/* Right Values Grid Card */}
                <div className="bg-bg-dark border border-white/5 rounded-[20px] p-[60px] shadow-[0_4px_30px_rgba(0,0,0,0.5)] max-lg:p-10">
                    <div className="grid grid-cols-2 gap-10 relative max-md:grid-cols-1 max-md:gap-5">

                        {/* Custom Grid Dividers with Tailwind arbitrary values */}
                        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent max-md:hidden"></div>
                        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent z-[1] max-md:hidden"></div>

                        {VALUES.map((value, index) => (
                            <div key={value.id} className={`flex flex-col gap-4 p-5 border-none relative ${index < 2 ? 'max-md:border-b max-md:border-white/10 max-md:pb-5' : 'max-md:border-b-0 max-md:pb-0'}`}>
                                <div className="flex items-center gap-3 mb-2.5">
                                    <div className="text-2xl text-accent-purple border-2 border-accent-purple rounded-full p-2 w-12 h-12 flex items-center justify-center box-border">
                                        {iconMap[value.iconKey as keyof typeof iconMap]}
                                    </div>
                                    <span className="text-xl font-semibold text-text-primary">{value.title}</span>
                                </div>
                                <p className="text-sm text-text-secondary leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default memo(OurValues);
