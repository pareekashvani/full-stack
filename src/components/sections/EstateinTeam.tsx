import { type FC, memo } from 'react';
import SectionHeader from '../common/SectionHeader';
import Card from '../common/Card';
import Button from '../common/Button';
import { FaTwitter } from 'react-icons/fa';
import { IoPaperPlaneOutline } from 'react-icons/io5';
import { TEAM_MEMBERS } from '../../data';

const EstateinTeam: FC = () => {

    return (
        <section className="py-section px-10 bg-bg-dark text-text-primary w-full max-sm:px-5 max-sm:py-10">
            <div className="max-w-[1400px] mx-auto">

                {/* Header */}
                <SectionHeader
                    title="Meet the Estatein Team"
                    description="At Estatein, our success is driven by the dedication and expertise of our team. Get to know the people behind our mission to make your real estate dreams a reality."
                />

                {/* Team Grid */}
                <div className="grid grid-cols-4 gap-card-gap max-lg:grid-cols-2 max-sm:grid-cols-1">
                    {TEAM_MEMBERS.map((member) => (
                        <Card key={member.id} padding="sm" className="flex flex-col items-center gap-5 relative">
                            <div className="w-full aspect-square rounded-[20px] relative overflow-visible">
                                <img
                                    src={member.image}
                                    alt={`${member.name}, ${member.role} at Estatein`}
                                    loading="lazy"
                                    className="w-full h-full object-cover rounded-[20px]"
                                />
                                <div className="absolute -bottom-[15px] left-1/2 -translate-x-1/2 bg-accent-purple text-white w-10 h-10 rounded-full flex items-center justify-center text-lg border-4 border-bg-card">
                                    <FaTwitter aria-hidden="true" />
                                </div>
                            </div>

                            <div className="text-center mt-2.5">
                                <h3 className="text-xl font-semibold m-0 text-text-primary">{member.name}</h3>
                                <p className="text-sm text-text-secondary mt-1">{member.role}</p>
                            </div>

                            <div className="w-full flex bg-white/10 rounded-[50px] px-4 py-1.5 items-center mt-auto">
                                <input
                                    type="text"
                                    placeholder="Say Hello 👋"
                                    aria-label={`Send message to ${member.name}`}
                                    className="bg-transparent border-none text-white text-sm flex-1 outline-none py-2 placeholder-[#888]"
                                />
                                <Button variant="primary" size="icon" className="w-8 h-8 rounded-full shrink-0 ml-2" aria-label={`Send message to ${member.name}`}>
                                    <IoPaperPlaneOutline aria-hidden="true" />
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default memo(EstateinTeam);
