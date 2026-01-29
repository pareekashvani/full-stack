import React from 'react';
import FourPointStar from './FourPointStar';
import { BsGridFill } from 'react-icons/bs';
import { HiLightningBolt } from 'react-icons/hi';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6';

const OurClients: React.FC = () => {
    const clients = [
        {
            since: '2019',
            name: 'ABC Corporation',
            domain: 'Commercial Real Estate',
            category: 'Luxury Home Development',
            testimonial: "Estatein's expertise in finding the perfect office space for our expanding operations was invaluable. They truly understand our business needs."
        },
        {
            since: '2018',
            name: 'GreenTech Enterprises',
            domain: 'Commercial Real Estate',
            category: 'Retail Space',
            testimonial: "Estatein's ability to identify prime retail locations helped us expand our brand presence. They are a trusted partner in our growth."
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

                    <h2 className="text-5xl font-bold m-0 leading-[1.2] max-sm:text-4xl">Our Valued Clients</h2>

                    <p className="text-text-secondary leading-relaxed text-base max-w-[900px]">
                        At Estatein, we have had the privilege of working with a diverse range of clients across various industries. Here are some of the clients we've had the pleasure of serving
                    </p>
                </div>

                {/* Clients Grid */}
                <div className="grid grid-cols-2 gap-[30px] mb-10 max-lg:grid-cols-1">
                    {clients.map((client, index) => (
                        <div key={index} className="bg-[#1A1A1A] border border-white/5 rounded-xl p-10 flex flex-col gap-8 shadow-[0_4px_20px_rgba(0,0,0,0.3)] max-sm:p-6">

                            {/* Card Header */}
                            <div className="flex justify-between items-start">
                                <div className="flex flex-col gap-1">
                                    <span className="text-text-secondary text-sm">Since {client.since}</span>
                                    <h3 className="text-2xl font-semibold text-text-primary m-0">{client.name}</h3>
                                </div>
                                <button className="bg-[#141414] border border-white/10 rounded-[8px] px-5 py-3 text-sm text-white cursor-pointer hover:bg-white/5 transition-colors max-sm:px-3 max-sm:py-2 max-sm:text-xs">
                                    Visit Website
                                </button>
                            </div>

                            {/* Details Grid */}
                            <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                                <div className="flex flex-col gap-2 border-r border-white/5 max-sm:border-r-0 max-sm:border-b max-sm:pb-4">
                                    <div className="flex items-center gap-2 text-text-secondary text-sm mb-1">
                                        <BsGridFill className="text-[#666]" />
                                        <span>Domain</span>
                                    </div>
                                    <span className="text-text-primary text-base font-medium">{client.domain}</span>
                                </div>
                                <div className="flex flex-col gap-2 pl-4 max-sm:pl-0">
                                    <div className="flex items-center gap-2 text-text-secondary text-sm mb-1">
                                        <HiLightningBolt className="text-[#666]" />
                                        <span>Category</span>
                                    </div>
                                    <span className="text-text-primary text-base font-medium">{client.category}</span>
                                </div>
                            </div>

                            {/* Testimonial Box */}
                            <div className="border border-white/5 rounded-xl p-6 bg-[#141414]">
                                <p className="text-text-secondary text-sm text-left mb-2">What They Said</p>
                                <p className="text-text-primary text-base leading-relaxed m-0">
                                    {client.testimonial}
                                </p>
                            </div>

                        </div>
                    ))}
                </div>

                {/* Footer / Pagination */}
                <div className="flex justify-between items-center py-5 border-t border-white/5 max-sm:flex-col max-sm:gap-5">
                    <div className="text-text-primary text-base">
                        01 <span className="text-text-secondary">of 10</span>
                    </div>

                    <div className="flex gap-4">
                        <button className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-white cursor-pointer transition-colors hover:bg-white/10 hover:border-white/30" aria-label="Previous">
                            <FaArrowLeft />
                        </button>
                        <button className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-white cursor-pointer bg-accent-purple/0 transition-colors hover:bg-accent-purple hover:border-accent-purple" aria-label="Next">
                            <FaArrowRight />
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default OurClients;
