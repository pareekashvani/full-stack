import { type FC, memo, useState, useEffect } from 'react';
import SectionHeader from '../common/SectionHeader';
import Card from '../common/Card';
import Button from '../common/Button';
import { FaTwitter } from 'react-icons/fa';
import { IoPaperPlaneOutline } from 'react-icons/io5';
import { getTeamMembers, type TeamMember } from '../../services/teamService';

const EstateinTeam: FC = () => {
    const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchTeam = async () => {
            try {
                const data = await getTeamMembers();
                console.log('Fetched Team Data:', data);
                setTeamMembers(data);
            } catch (err) {
                setError('Failed to load team members.');
            } finally {
                setLoading(false);
            }
        };


        fetchTeam();
    }, []);

    if (loading) {
        return <div className="text-center py-10 text-white">Loading team...</div>;
    }

    if (error) {
        return <div className="text-center py-10 text-red-500">{error}</div>;
    }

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
                    {teamMembers.map((member) => (
                        <Card key={member.id} padding="sm" className="flex flex-col items-center gap-5 relative">
                            <div className="w-full aspect-square rounded-[20px] relative overflow-visible">
                                <img
                                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(member.name || 'Team Member')}&background=random&size=200`}
                                    alt={`${member.name || 'Team Member'}, ${member.designation || 'Estatein Team'} at Estatein`}
                                    loading="lazy"
                                    className="w-full h-full object-cover rounded-[20px]"
                                />
                                {member.twitter && (
                                    <a
                                        href={member.twitter}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="absolute -bottom-[15px] left-1/2 -translate-x-1/2 bg-accent-purple text-white w-10 h-10 rounded-full flex items-center justify-center text-lg border-4 border-bg-card hover:bg-accent-purple/80 transition-colors"
                                        aria-label={`${member.name || 'Member'}'s Twitter`}
                                    >
                                        <FaTwitter aria-hidden="true" />
                                    </a>
                                )}
                            </div>

                            <div className="text-center mt-2.5">
                                <h3 className="text-xl font-semibold m-0 text-text-primary">{member.name || 'Team Member'}</h3>
                                <p className="text-sm text-text-secondary mt-1">{member.designation || 'Estatein Team'}</p>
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
