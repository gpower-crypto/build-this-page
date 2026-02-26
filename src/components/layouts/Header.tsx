import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, User, ShoppingCart, ArrowRight, X } from 'lucide-react';
import { Input } from '@/components/ui/input';

const Header: React.FC = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  return (
    <header className="flex flex-col items-center w-full bg-white z-50">
      {/* Top Promo Bar */}
      <div className="w-full bg-[#000000] text-white py-[7px] px-[30px] flex justify-center items-center relative overflow-hidden">
        <div className="flex items-center gap-[4px]">
          <span className="text-[12px] font-semibold tracking-wider">Get early access on launches and offers.</span>
          <Link to="/signup" className="text-[12px] underline ml-[4px]">Sign Up For Texts</Link>
          <ArrowRight size={14} className="ml-[2px]" />
        </div>
        
        <div className="absolute right-[30px] hidden md:flex items-center gap-[12px]">
          <div className="flex items-center gap-[4px]">
            <div className="w-[21px] h-[15px] bg-white flex items-center justify-center overflow-hidden">
                {/* Simplified US Flag placeholder */}
                <div className="w-full h-full bg-[#002868] relative">
                    <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-[#002868]"></div>
                    <div className="absolute top-0 right-0 w-full h-[2px] bg-[#BF0A30]"></div>
                    <div className="absolute top-[4px] right-0 w-full h-[2px] bg-[#BF0A30]"></div>
                </div>
            </div>
            <span className="text-[12px]">USD</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="w-full border-b border-[#DDDBDC] px-[20px] lg:px-[68px] h-[64px] flex items-center justify-between relative">
        {/* Left Links - Hidden when search is open */}
        {!isSearchOpen && (
          <nav className="hidden lg:flex items-center">
            <Link to="/women" className="px-[12px] py-[20px] text-[12px] text-[#262626] font-normal hover:opacity-70 transition-opacity">Women</Link>
            <div className="relative group">
              <Link to="/men" className="px-[12px] py-[20px] text-[12px] text-[#262626] font-normal hover:opacity-70 transition-opacity relative">
                Men
                <div className="absolute bottom-0 left-[12px] right-[12px] h-[2px] bg-[#262626]"></div>
              </Link>
            </div>
            <Link to="/about" className="px-[12px] py-[20px] text-[12px] text-[#262626] font-normal hover:opacity-70 transition-opacity">About</Link>
            <Link to="/stories" className="px-[12px] py-[20px] text-[12px] text-[#262626] font-normal hover:opacity-70 transition-opacity">Everworld Stories</Link>
          </nav>
        )}

        {/* Mobile Menu Icon Placeholder - Hidden when search is open */}
        {!isSearchOpen && (
          <div className="lg:hidden">
              <button className="p-2">
                  <div className="w-6 h-[2px] bg-[#262626] mb-1"></div>
                  <div className="w-6 h-[2px] bg-[#262626] mb-1"></div>
                  <div className="w-6 h-[2px] bg-[#262626]"></div>
              </button>
          </div>
        )}

        {/* Logo - Hidden when search is open on mobile, maybe always hidden when search is open for more space */}
        {!isSearchOpen && (
          <div className="absolute left-1/2 -translate-x-1/2">
            <Link to="/" className="flex items-center">
              <span className="text-[24px] font-bold tracking-[0.2em] text-[#262626]">EVERLANE</span>
            </Link>
          </div>
        )}

        {/* Search Bar Implementation */}
        {isSearchOpen && (
          <div className="flex-grow flex items-center justify-center px-[20px]">
            <div className="relative w-full max-w-[800px] flex items-center">
              <Search size={16} className="absolute left-[12px] text-[#737373]" />
              <Input 
                ref={searchInputRef}
                placeholder="Search products..." 
                className="w-full pl-[40px] pr-[40px] py-[20px] border-none focus-visible:ring-0 text-[14px] rounded-none bg-transparent"
              />
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="absolute right-[12px] p-[4px] text-[#737373] hover:text-[#262626]"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        )}

        {/* Right Icons */}
        <div className="flex items-center gap-[0px]">
          {!isSearchOpen && (
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="p-[12px] text-[#262626] hover:opacity-70 transition-opacity"
            >
              <Search size={16} strokeWidth={2} />
            </button>
          )}
          <button className="p-[12px] text-[#262626] hover:opacity-70 transition-opacity">
            <User size={16} strokeWidth={2} />
          </button>
          <button className="p-[12px] text-[#262626] hover:opacity-70 transition-opacity">
            <ShoppingCart size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Sub Navigation (About section highlighted) */}
      <div className="hidden lg:flex w-full justify-center border-b border-[#DDDBDC]">
        <nav className="flex items-center overflow-x-auto no-scrollbar">
          <Link to="/about" className="px-[12px] py-[12px] text-[12px] text-[#262626] whitespace-nowrap hover:opacity-70">About</Link>
          <Link to="/stores" className="px-[12px] py-[12px] text-[12px] text-[#262626] whitespace-nowrap hover:opacity-70">Stores</Link>
          <Link to="/factories" className="px-[12px] py-[12px] text-[12px] text-[#262626] whitespace-nowrap hover:opacity-70">Factories</Link>
          <Link to="/environmental" className="px-[12px] py-[12px] text-[12px] text-[#262626] whitespace-nowrap hover:opacity-70">Environmental Initiatives</Link>
          <Link to="/carbon" className="px-[12px] py-[12px] text-[12px] text-[#262626] whitespace-nowrap hover:opacity-70">Our Carbon Commitment</Link>
          <Link to="/impact" className="px-[12px] py-[12px] text-[12px] text-[#262626] whitespace-nowrap hover:opacity-70">Annual Impact Report</Link>
          <Link to="/cleaner-fashion" className="px-[12px] py-[12px] text-[12px] text-[#262626] whitespace-nowrap hover:opacity-70">Cleaner Fashion</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
