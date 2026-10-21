import React from 'react';
import { Menu, Search, User, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  onOpenMenu: () => void;
  onOpenSearch: () => void;
  onOpenProfile?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMenu, onOpenSearch, onOpenProfile }) => {
  const { totalItems, setIsCartOpen } = useCart();

  const announcementMessage =
    "Special deal is going on and make your order to get the order confirmed!";

  return (
    <header className="sticky top-0 z-40 w-full transition-all">
      {/* Top Full-Width Continuous Running Marquee Banner (No Rounded Box) */}
      <div className="bg-[#240202] text-[#F2C45E] py-2 overflow-hidden border-b border-[#D9A441]/40 shadow-xs select-none">
        <div className="flex w-max animate-marquee space-x-8 text-[11px] sm:text-xs font-semibold tracking-wide">
          
          {/* Segment 1 */}
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5 text-[#FFFDF9]">
              <span>✨</span>
              <span>{announcementMessage}</span>
            </span>
            <span className="text-[#D9A441]">✦</span>
            <span className="flex items-center space-x-1.5 text-[#F2C45E]">
              <span>🪔</span>
              <span>Handcrafted with Pure Desi Ghee • Delivered Fresh Daily</span>
            </span>
            <span className="text-[#D9A441]">✦</span>
          </div>

          {/* Segment 2 (Repeated for seamless loop) */}
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5 text-[#FFFDF9]">
              <span>✨</span>
              <span>{announcementMessage}</span>
            </span>
            <span className="text-[#D9A441]">✦</span>
            <span className="flex items-center space-x-1.5 text-[#F2C45E]">
              <span>🪔</span>
              <span>Handcrafted with Pure Desi Ghee • Delivered Fresh Daily</span>
            </span>
            <span className="text-[#D9A441]">✦</span>
          </div>

          {/* Segment 3 */}
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5 text-[#FFFDF9]">
              <span>✨</span>
              <span>{announcementMessage}</span>
            </span>
            <span className="text-[#D9A441]">✦</span>
            <span className="flex items-center space-x-1.5 text-[#F2C45E]">
              <span>🪔</span>
              <span>Handcrafted with Pure Desi Ghee • Delivered Fresh Daily</span>
            </span>
            <span className="text-[#D9A441]">✦</span>
          </div>

        </div>
      </div>

      {/* Main Navigation Bar - Deep Maroon Background Matching the Logo */}
      <div className="relative bg-[#350505] text-[#F2C45E] border-b border-[#D9A441]/40 shadow-maroon-md">
        
        {/* Festive Hanging Fairy Lights Motif */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-[radial-gradient(#F2C45E_1.5px,transparent_1.5px)] bg-[size:16px_16px] opacity-30 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between">
          
          {/* Left: Hamburger Menu */}
          <div className="flex items-center">
            <button
              onClick={onOpenMenu}
              aria-label="Open Navigation Menu"
              className="p-2 -ml-2 rounded-lg text-[#F2C45E] hover:bg-[#4B0808] transition-colors focus:outline-none focus:ring-1 focus:ring-[#D9A441]"
            >
              <Menu className="w-6 h-6 stroke-[2]" />
            </button>
          </div>

          {/* Center: Official Naivedhyam Logo (Seamlessly blending with Maroon background) */}
          <div className="flex-1 flex justify-center items-center px-2">
            <a
              href="/"
              className="flex items-center justify-center focus:outline-none focus:ring-1 focus:ring-[#D9A441] rounded-lg p-0.5"
              aria-label="Naivedhyam Home"
            >
              <img
                src="/assets/logo.png"
                alt="Naivedhyam — Traditional Indian Sweets & Karam"
                className="h-12 sm:h-14 md:h-16 w-auto object-contain drop-shadow"
              />
            </a>
          </div>

          {/* Right: Search, Profile/Account, Shopping Cart */}
          <div className="flex items-center space-x-1 sm:space-x-2">
            {/* Search Icon */}
            <button
              onClick={onOpenSearch}
              aria-label="Search sweets and savouries"
              className="p-2 rounded-lg text-[#F2C45E] hover:bg-[#4B0808] transition-colors focus:outline-none focus:ring-1 focus:ring-[#D9A441]"
            >
              <Search className="w-5 h-5 stroke-[2]" />
            </button>

            {/* User / Profile Icon */}
            <button
              onClick={onOpenProfile || onOpenMenu}
              aria-label="Customer Profile & Orders"
              className="p-2 rounded-lg text-[#F2C45E] hover:bg-[#4B0808] transition-colors focus:outline-none focus:ring-1 focus:ring-[#D9A441]"
            >
              <User className="w-5 h-5 stroke-[2]" />
            </button>

            {/* Shopping Cart Icon with Live Badge */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label={`Shopping Cart with ${totalItems} items`}
              className="relative p-2 -mr-1.5 rounded-lg text-[#F2C45E] hover:bg-[#4B0808] transition-colors focus:outline-none focus:ring-1 focus:ring-[#D9A441]"
            >
              <ShoppingBag className="w-5 h-5 stroke-[2]" />
              {totalItems > 0 && (
                <span className="absolute top-1 right-1 bg-[#D9A441] text-[#350505] text-[10px] font-extrabold h-4 min-w-[16px] px-1 rounded-full flex items-center justify-center border border-[#350505] animate-fadeIn shadow-xs">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

        </div>

        {/* Decorative Golden Garland Line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D9A441] to-transparent opacity-70" />
      </div>
    </header>
  );
};
