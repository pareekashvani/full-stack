import React, { useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { IoSparklesSharp } from 'react-icons/io5';

const Header: React.FC = () => {
  const [showBanner, setShowBanner] = useState(true);

  return (
    <div className="w-full relative z-50 font-sans">
      {/* Top Banner */}
      {showBanner && (
        <div
          className="bg-header-bg text-text-primary flex items-center justify-center py-3 px-5 text-sm relative border-b border-gray-15"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.03) 0px, rgba(255, 255, 255, 0.03) 1px, transparent 1px, transparent 10px)'
          }}
        >
          <div className="flex-1 text-center flex items-center justify-center gap-2">
            <span style={{ display: 'flex', alignItems: 'center' }}>
              <IoSparklesSharp style={{ marginRight: '8px', color: '#FFD700' }} />
              Discover Your Dream Property with Estatein
            </span>
            <span className="underline cursor-pointer ml-[5px]">Learn More</span>
          </div>
          <button
            className="bg-white/10 rounded-full w-6 h-6 flex items-center justify-center text-text-secondary absolute right-5 hover:bg-white/20 hover:text-text-primary transition-colors"
            onClick={() => setShowBanner(false)}
            aria-label="Close banner"
          >
            <FaTimes />
          </button>
        </div>
      )}

      {/* Main Navbar */}
      <nav className="bg-header-bg py-4 px-10 flex items-center justify-between border-b border-gray-15 md:px-5">
        <a href="/" className="flex items-center gap-2.5 font-semibold text-xl text-text-primary">
          {/* Custom SVG to match the Estatein logo roughly */}
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 2L2 9L16 16L30 9L16 2Z" fill="#9572FC" fillOpacity="0.5" />
            <path d="M16 30L30 23L16 16L2 23L16 30Z" fill="#9572FC" />
            <path d="M2 9V23L16 16V2L2 9Z" fill="#7B5CB8" />
          </svg>
          <span>Estatein</span>
        </a>

        <div className="flex items-center gap-2 max-md:hidden">
          <a href="#" className="text-text-secondary text-sm font-medium py-2.5 px-[18px] rounded-lg transition-all duration-200 cursor-pointer hover:text-text-primary hover:bg-white/5">Home</a>
          <a href="#" className="bg-bg-dark text-text-primary border border-gray-15 text-sm font-medium py-2.5 px-[18px] rounded-lg transition-all duration-200 cursor-pointer">About Us</a>
          <a href="#" className="text-text-secondary text-sm font-medium py-2.5 px-[18px] rounded-lg transition-all duration-200 cursor-pointer hover:text-text-primary hover:bg-white/5">Properties</a>
          <a href="#" className="text-text-secondary text-sm font-medium py-2.5 px-[18px] rounded-lg transition-all duration-200 cursor-pointer hover:text-text-primary hover:bg-white/5">Services</a>
        </div>

        <button className="bg-bg-dark text-text-primary py-2.5 px-5 rounded-lg text-sm font-medium border border-gray-15 transition-all duration-200 hover:bg-white/5 hover:border-text-secondary">
          Contact Us
        </button>
      </nav>
    </div>
  );
};

export default Header;
