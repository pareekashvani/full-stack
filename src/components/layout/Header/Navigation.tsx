import { type FC, memo } from 'react';
import Logo from '../../common/Logo';
import Button from '../../common/Button';
import { NAVIGATION_ITEMS } from '../../../constants';

const Navigation: FC = () => {
    return (
        <nav className="bg-header-bg py-4 px-10 flex items-center justify-between border-b border-gray-15 md:px-5">
            <Logo />

            <div className="flex items-center gap-2 max-md:hidden">
                {NAVIGATION_ITEMS.map((item) => (
                    <a
                        key={item.id}
                        href={item.href}
                        className={`${item.active ? 'bg-bg-dark text-text-primary border border-gray-15' : 'text-text-secondary hover:text-text-primary hover:bg-white/5'} text-sm font-medium py-2.5 px-[18px] rounded-lg transition-all duration-200 cursor-pointer`}
                    >
                        {item.label}
                    </a>
                ))}
            </div>

            <Button variant="secondary" className="hover:border-text-secondary">
                Contact Us
            </Button>
        </nav>
    );
};

export default memo(Navigation);
