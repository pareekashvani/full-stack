import React from 'react';
import FourPointStar from './FourPointStar';
import { FaTwitter } from 'react-icons/fa';
import { IoPaperPlaneOutline } from 'react-icons/io5';

import maxImg from '../assets/max-mitchell.png';
import sarahImg from '../assets/sarah-johnson.png';
import davidImg from '../assets/david-brown.png';
import michaelImg from '../assets/michael-turner.png';

const EstateinTeam: React.FC = () => {
    const team = [
        {
            name: 'Max Mitchell',
            role: 'Founder',
            image: maxImg
        },
        {
            name: 'Sarah Johnson',
            role: 'Chief Real Estate Officer',
            image: sarahImg
        },
        {
            name: 'David Brown',
            role: 'Head of Property Management',
            image: davidImg
        },
        {
            name: 'Michael Turner',
            role: 'Legal Counsel',
            image: michaelImg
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

                    <h2 className="text-5xl font-bold m-0 leading-[1.2] max-sm:text-4xl">Meet the Estatein Team</h2>

                    <p className="text-text-secondary leading-relaxed text-base max-w-[900px]">
                        At Estatein, our success is driven by the dedication and expertise of our team. Get to know the people behind our mission to make your real estate dreams a reality.
                    </p>
                </div>

                {/* Team Grid */}
                <div className="grid grid-cols-4 gap-[30px] max-lg:grid-cols-2 max-sm:grid-cols-1">
                    {team.map((member, index) => (
                        <div key={index} className="bg-[#1A1A1A] border border-white/5 rounded-xl p-6 flex flex-col items-center gap-5 relative shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                            <div className="w-full aspect-square rounded-[20px] relative overflow-visible">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover rounded-[20px]"
                                />
                                <div className="absolute -bottom-[15px] left-1/2 -translate-x-1/2 bg-accent-purple text-white w-10 h-10 rounded-full flex items-center justify-center text-lg border-4 border-[#1A1A1A]">
                                    <FaTwitter />
                                </div>
                            </div>

                            <div className="text-center mt-2.5">
                                <h3 className="text-xl font-semibold m-0 text-text-primary">{member.name}</h3>
                                <p className="text-sm text-text-secondary mt-1">{member.role}</p>
                            </div>

                            <div className="w-full flex bg-white/10 rounded-[50px] px-4 py-1.5 items-center mt-auto">
                                <input type="text" placeholder="Say Hello 👋" className="bg-transparent border-none text-white text-sm flex-1 outline-none py-2 placeholder-[#888]" />
                                <button className="bg-accent-purple text-white rounded-full w-8 h-8 flex items-center justify-center text-base shrink-0 ml-2 transition-colors duration-300 hover:bg-[#7A52E0]" aria-label="Send message">
                                    <IoPaperPlaneOutline />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default EstateinTeam;
