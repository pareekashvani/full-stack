import maxImg from '../assets/max-mitchell.png';
import sarahImg from '../assets/sarah-johnson.png';
import davidImg from '../assets/david-brown.png';
import michaelImg from '../assets/michael-turner.png';

import type { TeamMember } from '../types';

export const TEAM_MEMBERS: TeamMember[] = [
    {
        id: 'tm-1',
        name: 'Max Mitchell',
        role: 'Founder',
        image: maxImg,
    },
    {
        id: 'tm-2',
        name: 'Sarah Johnson',
        role: 'Chief Real Estate Officer',
        image: sarahImg,
    },
    {
        id: 'tm-3',
        name: 'David Brown',
        role: 'Head of Property Management',
        image: davidImg,
    },
    {
        id: 'tm-4',
        name: 'Michael Turner',
        role: 'Legal Counsel',
        image: michaelImg,
    },
];
