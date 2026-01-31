import { type FC, memo } from 'react';
import { BRAND } from '../../constants';

interface LogoProps {
    /** Additional CSS classes */
    className?: string;
    /** Whether to show the text alongside the icon (default: true) */
    showText?: boolean;
}

/**
 * Branding Logo component that renders the Estatein logo and optional text.
 * Renders as a link to the home page.
 */
const Logo: FC<LogoProps> = ({ className = '', showText = true }) => {
    return (
        <a href="/" className={`flex items-center gap-2.5 font-semibold text-xl text-text-primary ${className}`} aria-label="Estatein Home">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Estatein Logo Graphic">
                {BRAND.logo.paths.map((path) => (
                    <path key={path.id} {...path} />
                ))}
            </svg>
            {showText && <span>{BRAND.name}</span>}
        </a>
    );
};

export default memo(Logo);
