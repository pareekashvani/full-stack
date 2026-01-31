import { type FC, memo } from 'react';
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaYoutube } from 'react-icons/fa';
import { SOCIAL_LINKS } from '../../constants';
import Button from './Button';

const iconMap = {
    facebook: <FaFacebookF />,
    linkedin: <FaLinkedinIn />,
    twitter: <FaTwitter />,
    youtube: <FaYoutube />,
};

interface SocialLinksProps {
    className?: string;
}

const SocialLinks: FC<SocialLinksProps> = ({ className = '' }) => {
    return (
        <div className={`flex gap-2 ${className}`}>
            {(Object.keys(SOCIAL_LINKS) as Array<keyof typeof SOCIAL_LINKS>).map((key) => {
                const url = SOCIAL_LINKS[key];
                // Skip if URL is empty or not defined, though in this project they are strings
                if (!url) return null;

                const label = key.charAt(0).toUpperCase() + key.slice(1);

                return (
                    <Button
                        key={key}
                        as="a" // Use Button component as an anchor
                        href={url}
                        variant="icon"
                        className="w-10 h-10 rounded-full bg-bg-dark border border-white/5 hover:bg-accent-purple hover:text-white max-md:bg-bg-card"
                        aria-label={`Visit our ${label} page`}
                    >
                        <span aria-hidden="true">{iconMap[key]}</span>
                    </Button>
                );
            })}
        </div>
    );
};

export default memo(SocialLinks);
