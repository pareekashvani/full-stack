export interface TeamMember {
    id: string;
    name: string;
    role: string;
    image: string;
    social?: {
        twitter?: string;
        linkedin?: string;
    };
}

export interface Client {
    id: string;
    since: string;
    name: string;
    domain: string;
    category: string;
    testimonial: string;
    website?: string;
}

export interface ExperienceStep {
    id: string;
    step: string;
    title: string;
    description: string;
}

export interface NavigationItem {
    id: string;
    label: string;
    href: string;
    active: boolean;
}
