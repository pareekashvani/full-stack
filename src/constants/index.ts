export const COLORS = {
    bgDark: '#141414',
    bgCard: '#1A1A1A',
    accentPurple: '#9572FC',
    textPrimary: '#FFFFFF',
    textSecondary: '#999999',
    gray15: '#262626',
    gray666: '#666',
    border: '#262626',
} as const;

export const SPACING = {
    sectionPadding: 'py-section px-10',
    sectionPaddingMobile: 'max-sm:px-5 max-sm:py-10',
    cardGap: 'gap-card-gap',
    contentGap: 'gap-5',
} as const;

export const BRAND = {
    name: 'Estatein',
    logo: {
        paths: [
            { id: 'l1', d: 'M16 2L2 9L16 16L30 9L16 2Z', fill: '#9572FC', fillOpacity: 0.5 },
            { id: 'l2', d: 'M16 30L30 23L16 16L2 23L16 30Z', fill: '#9572FC' },
            { id: 'l3', d: 'M2 9V23L16 16V2L2 9Z', fill: '#7B5CB8' },
        ],
    },
} as const;

import type { NavigationItem } from '../types';

export const NAVIGATION_ITEMS: NavigationItem[] = [
    { id: 'nav-1', label: 'Home', href: '#', active: false },
    { id: 'nav-2', label: 'About Us', href: '#', active: true },
    { id: 'nav-3', label: 'Properties', href: '#', active: false },
    { id: 'nav-4', label: 'Services', href: '#', active: false },
];

export const FOOTER_LINKS = {
    home: [
        { id: 'fh-1', label: 'Hero Section', href: '#' },
        { id: 'fh-2', label: 'Features', href: '#' },
        { id: 'fh-3', label: 'Properties', href: '#' },
        { id: 'fh-4', label: 'Testimonials', href: '#' },
        { id: 'fh-5', label: "FAQ's", href: '#' },
    ],
    about: [
        { id: 'fa-1', label: 'Our Story', href: '#' },
        { id: 'fa-2', label: 'Our Works', href: '#' },
        { id: 'fa-3', label: 'How It Works', href: '#' },
        { id: 'fa-4', label: 'Our Team', href: '#' },
        { id: 'fa-5', label: 'Our Clients', href: '#' },
    ],
    properties: [
        { id: 'fp-1', label: 'Portfolio', href: '#' },
        { id: 'fp-2', label: 'Categories', href: '#' },
    ],
    services: [
        { id: 'fs-1', label: 'Valuation Mastery', href: '#' },
        { id: 'fs-2', label: 'Strategic Marketing', href: '#' },
        { id: 'fs-3', label: 'Negotiation Wizardry', href: '#' },
        { id: 'fs-4', label: 'Closing Success', href: '#' },
        { id: 'fs-5', label: 'Property Management', href: '#' },
    ],
    contact: [
        { id: 'fc-1', label: 'Contact Form', href: '#' },
        { id: 'fc-2', label: 'Our Offices', href: '#' },
    ],
} as const;

export const SOCIAL_LINKS = {
    facebook: '#',
    linkedin: '#',
    twitter: '#',
    youtube: '#',
} as const;
