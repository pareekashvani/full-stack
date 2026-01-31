import { type FC, type ReactNode, type ElementType, type ButtonHTMLAttributes, type AnchorHTMLAttributes, memo } from 'react';

type BaseProps = {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'icon';
    size?: 'sm' | 'md' | 'lg' | 'icon';
    children: ReactNode;
    className?: string;
    as?: ElementType;
};

type ButtonAsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type ButtonAsAnchor = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

/**
 * Reusable Button component that can render as a <button> or <a> tag.
 * Supports various semantic variants and sizes, and handles polymorphic rendering
 * based on the presence of the `href` prop.
 * 
 * @param {string} [variant='primary'] - Visual style variant
 * @param {string} [size='md'] - Button size
 */
const Button: FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    as,
    children,
    className = '',
    href,
    ...props
}) => {
    const baseClasses = 'font-medium rounded-lg transition-all duration-200 flex items-center justify-center';

    const variantClasses = {
        primary: 'bg-accent-purple text-white hover:bg-accent-purple-hover',
        secondary: 'bg-bg-dark text-text-primary border border-gray-15 hover:bg-white/5 hover:border-text-secondary',
        outline: 'border border-white/10 text-white hover:bg-white/10',
        ghost: 'bg-white/10 text-text-secondary hover:text-text-primary hover:bg-white/5',
        icon: 'bg-white/10 text-text-secondary hover:bg-white/20 hover:text-text-primary', // For header close button
    };

    const sizeClasses = {
        sm: 'py-2 px-4 text-sm',
        md: 'py-2.5 px-5 text-sm',
        lg: 'py-4 px-8 text-base',
        icon: 'w-6 h-6 rounded-full p-0', // For icon-only buttons
    };

    const computedClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

    if (href) {
        return (
            <a href={href} className={computedClasses.trim()} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
                {children}
            </a>
        );
    }

    return (
        <button className={computedClasses.trim()} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
            {children}
        </button>
    );
};

export default memo(Button);
