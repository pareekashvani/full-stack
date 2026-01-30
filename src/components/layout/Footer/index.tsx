import { type FC } from 'react';
import NewsletterForm from './NewsletterForm';
import FooterLinks from './FooterLinks';
import FooterBottom from './FooterBottom';

const Footer: FC = () => {
    return (
        <footer className="bg-bg-dark pt-[80px] pb-8 px-10 w-full max-sm:px-5 max-sm:pt-10">
            <div className="max-w-[1400px] mx-auto flex flex-col gap-section">
                {/* Top Section: Logo/Form & Links */}
                <div className="flex justify-between gap-20 max-lg:flex-col max-lg:gap-10">
                    <NewsletterForm />
                    <FooterLinks />
                </div>

                {/* Bottom Bar */}
                <FooterBottom />
            </div>
        </footer>
    );
};

export default Footer;
