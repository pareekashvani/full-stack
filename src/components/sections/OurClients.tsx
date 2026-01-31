import { type FC, memo } from 'react';
import SectionHeader from '../common/SectionHeader';
import Card from '../common/Card';
import Button from '../common/Button';
import { BsGridFill } from 'react-icons/bs';
import { HiLightningBolt } from 'react-icons/hi';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6';
import { CLIENTS } from '../../data';

const OurClients: FC = () => {

    return (
        <section className="py-section px-10 bg-bg-dark text-text-primary w-full max-sm:px-5 max-sm:py-10">
            <div className="max-w-[1400px] mx-auto">
                {/* Header */}
                <SectionHeader
                    title="Our Valued Clients"
                    description="At Estatein, we have had the privilege of working with a diverse range of clients. Here are some of their stories."
                />

                {/* Clients Grid */}
                <div className="grid grid-cols-2 gap-card-gap mb-10 max-lg:grid-cols-1">
                    {CLIENTS.map((client) => (
                        <Card key={client.id} className="flex flex-col gap-8">

                            {/* Card Header */}
                            <div className="flex justify-between items-start">
                                <div className="flex flex-col gap-1">
                                    <span className="text-text-secondary text-sm">Since {client.since}</span>
                                    <h3 className="text-2xl font-semibold text-text-primary m-0">{client.name}</h3>
                                </div>
                                <Button variant="secondary" className="px-5 py-3 text-sm rounded-[8px] max-sm:px-3 max-sm:py-2 max-sm:text-xs">
                                    Visit Website
                                </Button>
                            </div>

                            {/* Details Grid */}
                            <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                                <div className="flex flex-col gap-2 border-r border-white/5 max-sm:border-r-0 max-sm:border-b max-sm:pb-4">
                                    <div className="flex items-center gap-2 text-text-secondary text-sm mb-1">
                                        <BsGridFill className="text-gray-666" />
                                        <span>Domain</span>
                                    </div>
                                    <span className="text-text-primary text-base font-medium">{client.domain}</span>
                                </div>
                                <div className="flex flex-col gap-2 pl-4 max-sm:pl-0">
                                    <div className="flex items-center gap-2 text-text-secondary text-sm mb-1">
                                        <HiLightningBolt className="text-gray-666" />
                                        <span>Category</span>
                                    </div>
                                    <span className="text-text-primary text-base font-medium">{client.category}</span>
                                </div>
                            </div>

                            {/* Testimonial Box */}
                            <div className="border border-white/5 rounded-xl p-6 bg-bg-dark">
                                <p className="text-text-secondary text-sm text-left mb-2">What They Said</p>
                                <p className="text-text-primary text-base leading-relaxed m-0">
                                    {client.testimonial}
                                </p>
                            </div>

                        </Card>
                    ))}
                </div >

                {/* Footer / Pagination */}
                <div className="flex justify-between items-center py-5 border-t border-white/5 max-sm:flex-col max-sm:gap-5" >
                    <div className="text-text-primary text-base">
                        01 <span className="text-text-secondary">of 10</span>
                    </div>

                    <div className="flex gap-4">
                        <Button variant="outline" size="icon" className="w-11 h-11 rounded-full border-white/10 hover:border-white/30" aria-label="Previous">
                            <FaArrowLeft />
                        </Button>
                        <Button variant="primary" size="icon" className="w-11 h-11 rounded-full border border-accent-purple bg-transparent hover:bg-accent-purple" aria-label="Next">
                            <FaArrowRight />
                        </Button>
                    </div>
                </div >

            </div >
        </section >
    );
};

export default memo(OurClients);
