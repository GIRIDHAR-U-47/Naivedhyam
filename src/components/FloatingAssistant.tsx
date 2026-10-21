import React, { useState } from 'react';
import { Bell, ShoppingBag, X } from 'lucide-react';
import { brandConfig } from '../config/brand';

export const FloatingAssistant: React.FC = () => {
  const [showBellNotice, setShowBellNotice] = useState(false);

  const dadiWhatsappUrl = `https://wa.me/${brandConfig.whatsappNumber}?text=${encodeURIComponent('Namaskaram! I would like sweet recommendations for a family celebration.')}`;

  return (
    <>
      {/* Floating Bell Announcement Modal / Popover */}
      {showBellNotice && (
        <div className="fixed bottom-20 left-4 z-50 max-w-xs bg-[#350505] text-[#FFF7E8] p-3.5 rounded-2xl border-2 border-[#D9A441] shadow-2xl animate-slideUp text-xs">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-1.5 font-bold text-[#F2C45E]">
              <Bell className="w-4 h-4 text-[#F2C45E]" />
              <span>Today's Fresh Batches</span>
            </div>
            <button
              onClick={() => setShowBellNotice(false)}
              className="text-[#F2C45E]/70 hover:text-white p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="mt-1.5 text-[11px] text-[#FFFDF9]/90 leading-relaxed">
            Freshly prepared 7 Cup Cake and Royal Ghee Mysore Pak came out of the kitchen this morning! Order now for same-day delivery.
          </p>
        </div>
      )}

      {/* Floating Left: Notification Bell Button (matching reference image) */}
      <button
        onClick={() => setShowBellNotice((prev) => !prev)}
        aria-label="Fresh Batch Notifications"
        className="fixed bottom-16 sm:bottom-6 left-4 z-40 w-11 h-11 rounded-full bg-gradient-to-tr from-[#E4B655] to-[#F7D788] text-[#350505] flex items-center justify-center shadow-lg border-2 border-[#D9A441] hover:scale-105 active:scale-95 transition-all"
      >
        <Bell className="w-5 h-5 fill-[#350505] animate-bounce" />
      </button>

      {/* Floating Right: Dadi Assistant Avatar Button with Headset (matching reference image) */}
      <a
        href={dadiWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Direct Sweet Advice on WhatsApp"
        className="fixed bottom-16 sm:bottom-6 right-3.5 z-40 group flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
      >
        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full p-1 bg-gradient-to-tr from-[#D9A441] via-[#F2C45E] to-[#B87E1C] shadow-2xl border border-[#350505]">
          
          {/* Avatar Face */}
          <div className="w-full h-full rounded-full overflow-hidden bg-[#FFF7E8] border border-[#D9A441]/50 flex items-center justify-center">
            {/* Grandmother with spectacles and headset illustration */}
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Background gradient */}
              <circle cx="50" cy="50" r="48" fill="#FFF7E8" />
              
              {/* Grey Hair Bun */}
              <circle cx="50" cy="32" r="28" fill="#B0A8A0" />
              
              {/* Face */}
              <circle cx="50" cy="52" r="24" fill="#F8CBA6" />
              
              {/* Maroon Saree Pallu on shoulder */}
              <path d="M 26 70 Q 50 64 74 70 L 80 100 L 20 100 Z" fill="#4B0808" />
              <path d="M 20 75 Q 40 70 55 90 L 20 100 Z" fill="#641010" />
              <circle cx="50" cy="42" r="2" fill="#801818" /> {/* Red Bindi */}
              
              {/* Spectacles */}
              <circle cx="43" cy="48" r="6" fill="none" stroke="#350505" strokeWidth="1.5" />
              <circle cx="57" cy="48" r="6" fill="none" stroke="#350505" strokeWidth="1.5" />
              <line x1="49" y1="48" x2="51" y2="48" stroke="#350505" strokeWidth="1.5" />
              
              {/* Friendly Eyes and Smile */}
              <path d="M 40 47 Q 43 45 46 47" fill="none" stroke="#350505" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M 54 47 Q 57 45 60 47" fill="none" stroke="#350505" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M 44 58 Q 50 63 56 58" fill="none" stroke="#801818" strokeWidth="1.5" strokeLinecap="round" />
              
              {/* Headset Band and Microphone */}
              <path d="M 28 50 C 28 25 72 25 72 50" fill="none" stroke="#230202" strokeWidth="2.5" />
              <circle cx="28" cy="50" r="4" fill="#230202" />
              <circle cx="72" cy="50" r="4" fill="#230202" />
              <path d="M 72 52 Q 68 62 58 63" fill="none" stroke="#230202" strokeWidth="1.8" />
              <circle cx="58" cy="63" r="2.5" fill="#25D366" />
            </svg>
          </div>

          {/* Mini WhatsApp / Cart Badge on bottom-right of avatar */}
          <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#B87E1C] border-2 border-white flex items-center justify-center text-white shadow-md">
            <ShoppingBag className="w-3.5 h-3.5" />
          </div>

        </div>
      </a>
    </>
  );
};
