import React from 'react';

interface SectionStarsProps {
    className?: string;
}

const FourPointStar = ({ className }: SectionStarsProps) => {
    return (
        <div className={`flex items-center gap-1 ${className ?? ""}`}>
            {/* Large Star */}
            <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                className="text-[#666]"
            >
                <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
            </svg>

            {/* Medium Star */}
            <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                className="text-[#666] opacity-60"
            >
                <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
            </svg>

            {/* Small Star */}
            <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                className="text-[#666] opacity-30"
            >
                <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
            </svg>
        </div>
    );
};

export default FourPointStar;
