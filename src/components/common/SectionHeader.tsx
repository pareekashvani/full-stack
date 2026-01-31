import { type FC, memo } from 'react';
import FourPointStar from './FourPointStar';

interface SectionHeaderProps {
    /** The main heading text to display */
    title: string;
    /** The descriptive text displayed below the title */
    description: string;
    /** Additional CSS classes to apply to the container */
    className?: string;
}

/**
 * SectionHeader component displays a consistent header for sections
 * with a star icon, title, and description.
 * 
 * @component
 */
const SectionHeader: FC<SectionHeaderProps> = ({
    title,
    description,
    className = ''
}) => {
    return (
        <div className={`flex flex-col gap-5 mb-[50px] text-left ${className}`}>
            <div className="flex gap-1 -mb-2.5">
                <FourPointStar className="-ml-2" />
            </div>
            <h2 className="text-5xl font-bold m-0 leading-[1.2] max-sm:text-4xl">
                {title}
            </h2>
            <p className="text-text-secondary leading-relaxed text-base max-w-[900px]">
                {description}
            </p>
        </div>
    );
};

export default memo(SectionHeader);
