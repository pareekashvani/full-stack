import { type FC } from 'react';
import { FaTimes } from 'react-icons/fa';
import { IoSparklesSharp } from 'react-icons/io5';

interface BannerProps {
    onClose: () => void;
}

const Banner: FC<BannerProps> = ({ onClose }) => {
    return (
        <div
            className="bg-header-bg text-text-primary flex items-center justify-center py-3 px-5 text-sm relative border-b border-gray-15 bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_1px,transparent_1px,transparent_10px)]"
        >
            <div className="flex-1 text-center flex items-center justify-center gap-2">
                <span style={{ display: 'flex', alignItems: 'center' }}>
                    <IoSparklesSharp style={{ marginRight: '8px' }} className="text-accent-gold" />
                    Discover Your Dream Property with Estatein
                </span>
                <span className="underline cursor-pointer ml-[5px]">Learn More</span>
            </div>
            <button
                className="bg-white/10 rounded-full w-6 h-6 flex items-center justify-center text-text-secondary absolute right-5 hover:bg-white/20 hover:text-text-primary transition-colors"
                onClick={onClose}
                aria-label="Close banner"
            >
                <FaTimes />
            </button>
        </div>
    );
};

export default Banner;
