import React from 'react';
import FourPointStar from './FourPointStar';
import { FaStar, FaGraduationCap, FaUserFriends } from 'react-icons/fa';

const OurValues: React.FC = () => {
    return (
        <section className="py-[60px] px-10 bg-bg-dark text-text-primary w-full max-sm:px-5 max-sm:py-10">
            <div className="grid grid-cols-[1fr_1.5fr] gap-20 max-w-[1400px] mx-auto items-center max-lg:grid-cols-1 max-lg:gap-10">
                {/* Left Content */}
                <div className="flex flex-col gap-6">
                    <div className="flex gap-1 -mb-2.5">
                        <FourPointStar className="-ml-2" />
                    </div>

                    <h2 className="text-5xl font-bold m-0 leading-[1.2] max-sm:text-4xl">Our Values</h2>

                    <p className="text-text-secondary leading-relaxed text-base">
                        Our story is one of continuous growth and evolution. We started as a small team with big
                        dreams, determined to create a real estate platform that transcended the ordinary.
                    </p>
                </div>

                {/* Right Values Grid Card */}
                <div className="bg-[#141414] border border-white/5 rounded-[20px] p-[60px] shadow-[0_4px_30px_rgba(0,0,0,0.5)] max-lg:p-10">
                    <div className="grid grid-cols-2 gap-10 relative max-md:grid-cols-1 max-md:gap-5">

                        {/* Custom Grid Dividers with Tailwind arbitrary values */}
                        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent max-md:hidden"></div>
                        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent z-[1] max-md:hidden"></div>

                        {/* Item 1: Trust */}
                        <div className="flex flex-col gap-4 p-5 border-none relative max-md:border-b max-md:border-white/10 max-md:pb-5">
                            <div className="flex items-center gap-3 mb-2.5">
                                <div className="text-2xl text-accent-purple border-2 border-accent-purple rounded-full p-2 w-12 h-12 flex items-center justify-center box-border">
                                    <FaStar />
                                </div>
                                <span className="text-xl font-semibold text-text-primary">Trust</span>
                            </div>
                            <p className="text-sm text-text-secondary leading-relaxed">
                                Trust is the cornerstone of every successful real estate transaction.
                            </p>
                        </div>

                        {/* Item 2: Excellence */}
                        <div className="flex flex-col gap-4 p-5 border-none relative max-md:border-b max-md:border-white/10 max-md:pb-5">
                            <div className="flex items-center gap-3 mb-2.5">
                                <div className="text-2xl text-accent-purple border-2 border-accent-purple rounded-full p-2 w-12 h-12 flex items-center justify-center box-border">
                                    <FaGraduationCap />
                                </div>
                                <span className="text-xl font-semibold text-text-primary">Excellence</span>
                            </div>
                            <p className="text-sm text-text-secondary leading-relaxed">
                                We set the bar high for ourselves. From the properties we list to the services we provide.
                            </p>
                        </div>

                        {/* Item 3: Client-Centric */}
                        <div className="flex flex-col gap-4 p-5 border-none relative max-md:border-b max-md:border-white/10 max-md:pb-5">
                            <div className="flex items-center gap-3 mb-2.5">
                                <div className="text-2xl text-accent-purple border-2 border-accent-purple rounded-full p-2 w-12 h-12 flex items-center justify-center box-border">
                                    <FaUserFriends />
                                </div>
                                <span className="text-xl font-semibold text-text-primary">Client-Centric</span>
                            </div>
                            <p className="text-sm text-text-secondary leading-relaxed">
                                Your dreams and needs are at the center of our universe. We listen, understand.
                            </p>
                        </div>

                        {/* Item 4: Our Commitment */}
                        <div className="flex flex-col gap-4 p-5 border-none relative max-md:border-b-0 max-md:pb-0">
                            <div className="flex items-center gap-3 mb-2.5">
                                <div className="text-2xl text-accent-purple border-2 border-accent-purple rounded-full p-2 w-12 h-12 flex items-center justify-center box-border">
                                    <FaStar />
                                </div>
                                <span className="text-xl font-semibold text-text-primary">Our Commitment</span>
                            </div>
                            <p className="text-sm text-text-secondary leading-relaxed">
                                We are dedicated to providing you with the highest level of service, professionalism, and support.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OurValues;
