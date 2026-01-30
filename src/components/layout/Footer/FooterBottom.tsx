import { type FC } from 'react';
import SocialLinks from '../../common/SocialLinks';
import { BRAND } from '../../../constants';

const FooterBottom: FC = () => {
    return (
        <div className="flex justify-between items-center py-5 gap-5 border-t border-white/5 bg-bg-card px-5 rounded-lg max-md:flex-col-reverse max-md:bg-transparent max-md:p-0 max-md:border-none">
            <div className="flex gap-8 items-center max-md:flex-col max-md:gap-4">
                <span className="text-text-primary text-sm">@2023 {BRAND.name}. All Rights Reserved.</span>
                <a href="#" className="text-text-primary text-sm hover:text-accent-purple transition-colors">Terms & Conditions</a>
            </div>

            <SocialLinks />
        </div>
    );
};

export default FooterBottom;
