import { useState, type FC } from 'react';
import Banner from './Banner';
import Navigation from './Navigation';

const Header: FC = () => {
  const [showBanner, setShowBanner] = useState(true);

  return (
    <div className="w-full relative z-50 font-sans">
      {showBanner && <Banner onClose={() => setShowBanner(false)} />}
      <Navigation />
    </div>
  );
};

export default Header;
