import apiclient from '../api/axiosClient';

export interface TeamMember {
    id: number;
    name: string;
    designation: string | null;
    twitter: string | null;
}

interface TeamResponse {
    success: boolean;
    team: TeamMember[];
}

export const getTeamMembers = async (): Promise<TeamMember[]> => {
    try {
        const response = await apiclient.get<TeamResponse>('/team-members');

        if (response.data.success) {
            return response.data.team;
        } else {
            throw new Error('API returned unsuccessful response');
        }

    } catch (error) {
        console.error('Error fetching team members:', error);
        throw error;
    }
};
