import { type FC, type ReactNode, memo } from 'react';

interface CardProps {
    /** The content to be rendered inside the card */
    children: ReactNode;
    /** Additional CSS classes */
    className?: string;
    /** Visual style variant of the card */
    variant?: 'default' | 'withBorder' | 'gradient';
    /** Internal padding size */
    padding?: 'none' | 'sm' | 'md' | 'lg';
}

/**
 * versatile Card component wrapper with support for different variants and padding sizes.
 * Used as the main container for content blocks.
 */
const Card: FC<CardProps> = ({
    children,
    className = '',
    variant = 'default',
    padding = 'md'
}) => {
    const baseClasses = 'bg-bg-card border border-white/5 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.3)]';

    const paddingClasses = {
        none: '',
        sm: 'p-6',
        md: 'p-10 max-sm:p-6',
        lg: 'p-section max-lg:p-10',
    };

    const variantClasses = {
        default: '',
        withBorder: 'relative',
        gradient: 'bg-[linear-gradient(135deg,rgba(149,114,252,0.1)_0%,rgba(26,26,26,0)_30%),_#1A1A1A]',
    };

    return (
        <div className={`${baseClasses} ${paddingClasses[padding]} ${variantClasses[variant]} ${className}`}>
            {variant === 'withBorder' && (
                <div className="absolute top-0 left-0 bottom-0 w-[2px] bg-gradient-to-b from-accent-purple to-transparent"></div>
            )}
            {children}
        </div>
    );
};

export default memo(Card);
