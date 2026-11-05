import React from 'react';
import {
  X,
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { brandConfig } from '../config/brand';
import { CategoryId } from '../types';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCategory: (catId: CategoryId) => void;
  onOpenStory: () => void;
  onOpenContact: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  onSelectCategory,
  onOpenStory,
  onOpenContact,
}) => {
  if (!isOpen) return null;

  const handleNavClick = (action: () => void) => {
    action();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity animate-fadeIn"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="relative w-full max-w-xs sm:max-w-sm bg-[#FFFCF4] text-[#54221A] h-full shadow-2xl flex flex-col z-10 animate-slideDown overflow-y-auto">
        {/* Drawer Header with Logo & Close */}
        <div className="p-4 bg-[#350505] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
          <div className="flex items-center space-x-3">
            <img
              src="/assets/logo.png"
              alt="Naivedhyam Logo"
              className="h-10 w-auto object-contain"
            />
            <div>
              <div className="font-serif text-lg tracking-wide text-[#F2C45E]">Naivedhyam</div>
              <div className="text-[10px] tracking-wider text-[#D9A441] uppercase">Traditional Sweets</div>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="p-1.5 rounded-full text-[#F2C45E] hover:bg-[#4B0808] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 py-4 px-3 space-y-1">
          <div className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-[#D9A441] uppercase">
            Browse Store
          </div>

          <button
            onClick={() => handleNavClick(() => onSelectCategory('all'))}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-[#FFF7E8] text-left transition-colors"
          >
            <span>Home</span>
            <ChevronRight className="w-4 h-4 text-[#D9A441]" />
          </button>

          <button
            onClick={() => handleNavClick(() => onSelectCategory('all'))}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-[#FFF7E8] text-left transition-colors"
          >
            <span className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-[#D9A441]" />
              <span>Shop All</span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#D9A441]" />
          </button>

          <button
            onClick={() => handleNavClick(() => onSelectCategory('sweets'))}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-[#FFF7E8] text-left transition-colors"
          >
            <span>Traditional Sweets</span>
            <ChevronRight className="w-4 h-4 text-[#D9A441]" />
          </button>

          <button
            onClick={() => handleNavClick(() => onSelectCategory('karam'))}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-[#FFF7E8] text-left transition-colors"
          >
            <span>Karam & Savouries</span>
            <ChevronRight className="w-4 h-4 text-[#D9A441]" />
          </button>

          <button
            onClick={() => handleNavClick(() => onSelectCategory('gift-boxes'))}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-[#FFF7E8] text-left transition-colors"
          >
            <span>Gift Boxes</span>
            <ChevronRight className="w-4 h-4 text-[#D9A441]" />
          </button>

          <div className="pt-3 pb-2 px-3 text-[11px] font-semibold tracking-wider text-[#D9A441] uppercase border-t border-[#D9A441]/20">
            About & Care
          </div>

          <button
            onClick={() => handleNavClick(onOpenStory)}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-[#FFF7E8] text-left transition-colors"
          >
            <span>Our Story</span>
            <ChevronRight className="w-4 h-4 text-[#D9A441]" />
          </button>

          <button
            onClick={() => handleNavClick(onOpenContact)}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-[#FFF7E8] text-left transition-colors"
          >
            <span>Contact Us</span>
            <ChevronRight className="w-4 h-4 text-[#D9A441]" />
          </button>
        </div>

        {/* WhatsApp Quick Connect Button */}
        <div className="p-4 bg-[#FFF7E8] border-t border-[#D9A441]/30 space-y-3">
          <a
            href={`https://wa.me/${brandConfig.whatsappNumber}?text=${encodeURIComponent('Namaskaram! I would like to inquire about Naivedhyam sweets.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#20BD5A] text-white py-2.5 px-4 rounded-xl font-medium text-sm shadow-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Chat on WhatsApp</span>
          </a>

          <div className="text-xs text-[#54221A]/85 space-y-1.5 pt-1">
            <div className="flex items-center space-x-2 font-sans font-semibold text-[#4B0808]">
              <Phone className="w-3.5 h-3.5 text-[#4B0808]" />
              <span>{brandConfig.displayPhone}</span>
            </div>
            <div className="flex items-center space-x-2 font-sans">
              <Clock className="w-3.5 h-3.5 text-[#4B0808]" />
              <span>{brandConfig.businessHours}</span>
            </div>
            <div className="space-y-1 pt-1 border-t border-[#D9A441]/20">
              <div className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#4B0808] shrink-0 mt-0.5" />
                <span className="text-[11px] leading-tight"><strong>Shop at:</strong> Kumbakonam (Cloud Kitchen)</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="w-3.5 text-center text-xs">🚚</span>
                <span className="text-[11px] leading-tight"><strong>Delivery:</strong> Koustubham, Thiruvidaimaruthur Only</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
