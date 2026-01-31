import { type FC, memo } from 'react';
import { FaPaperPlane } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import Logo from '../../common/Logo';

const NewsletterForm: FC = () => {
    return (
        <div className="flex flex-col gap-6 w-[30%] max-lg:w-full">
            <Logo />

            <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-666 text-xl">
                    <HiOutlineMail />
                </div>
                <input
                    type="email"
                    placeholder="Enter Your Email"
                    aria-label="Enter your email to subscribe to newsletter"
                    className="w-full bg-bg-card border border-white/5 rounded-[10px] py-3.5 pl-12 pr-12 text-sm text-text-primary outline-none focus:border-accent-purple/50 transition-colors placeholder:text-gray-666"
                />
                <button
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-primary hover:text-accent-purple transition-colors p-1"
                    aria-label="Subscribe"
                >
                    <FaPaperPlane className="rotate-0" />
                </button>
            </div>
        </div>
    );
};

export default memo(NewsletterForm);
