import { type FC, memo } from 'react';
import { FOOTER_LINKS } from '../../../constants';

const FooterLinks: FC = () => {
    return (
        <div className="grid grid-cols-5 gap-10 flex-1 max-md:grid-cols-2 max-sm:grid-cols-2 max-sm:gap-x-5 max-sm:gap-y-10">
            {/* Column 1 */}
            <div className="flex flex-col gap-5">
                <h4 className="text-text-secondary font-medium text-base m-0">Home</h4>
                <div className="flex flex-col gap-3">
                    {FOOTER_LINKS.home.map((link) => (
                        <a key={link.id} href={link.href} className="text-text-primary text-sm hover:text-accent-purple transition-colors">{link.label}</a>
                    ))}
                </div>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-5">
                <h4 className="text-text-secondary font-medium text-base m-0">About Us</h4>
                <div className="flex flex-col gap-3">
                    {FOOTER_LINKS.about.map((link) => (
                        <a key={link.id} href={link.href} className="text-text-primary text-sm hover:text-accent-purple transition-colors">{link.label}</a>
                    ))}
                </div>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-5">
                <h4 className="text-text-secondary font-medium text-base m-0">Properties</h4>
                <div className="flex flex-col gap-3">
                    {FOOTER_LINKS.properties.map((link) => (
                        <a key={link.id} href={link.href} className="text-text-primary text-sm hover:text-accent-purple transition-colors">{link.label}</a>
                    ))}
                </div>
            </div>

            {/* Column 4 */}
            <div className="flex flex-col gap-5">
                <h4 className="text-text-secondary font-medium text-base m-0">Services</h4>
                <div className="flex flex-col gap-3">
                    {FOOTER_LINKS.services.map((link) => (
                        <a key={link.id} href={link.href} className="text-text-primary text-sm hover:text-accent-purple transition-colors">{link.label}</a>
                    ))}
                </div>
            </div>

            {/* Column 5 */}
            <div className="flex flex-col gap-5">
                <h4 className="text-text-secondary font-medium text-base m-0">Contact Us</h4>
                <div className="flex flex-col gap-3">
                    {FOOTER_LINKS.contact.map((link) => (
                        <a key={link.id} href={link.href} className="text-text-primary text-sm hover:text-accent-purple transition-colors">{link.label}</a>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default memo(FooterLinks);
