import React from 'react';
import { Sparkles, Gift, Award } from 'lucide-react';
import { CategoryId } from '../types';

interface BottomBarProps {
  onSelectTab: (categoryId: CategoryId) => void;
  currentCategory: CategoryId;
}

export const BottomBar: React.FC<BottomBarProps> = ({ onSelectTab, currentCategory }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border-t border-[#D9A441]/40 shadow-lg px-4 py-2 flex items-center justify-around sm:hidden">
      
      {/* New Arrivals Tab */}
      <button
        onClick={() => onSelectTab('all')}
        className={`flex flex-col items-center space-y-1 transition-colors ${
          currentCategory === 'all' ? 'text-[#4B0808] font-bold' : 'text-[#54221A]/70 hover:text-[#4B0808]'
        }`}
      >
        <Sparkles className="w-4 h-4 text-[#D9A441]" />
        <span className="text-[11px] tracking-tight">New Arrivals</span>
      </button>

      {/* Gifting Tab */}
      <button
        onClick={() => onSelectTab('gift-store')}
        className={`flex flex-col items-center space-y-1 transition-colors ${
          currentCategory === 'gift-store' ? 'text-[#4B0808] font-bold' : 'text-[#54221A]/70 hover:text-[#4B0808]'
        }`}
      >
        <Gift className="w-4 h-4 text-[#D9A441]" />
        <span className="text-[11px] tracking-tight">Gifting</span>
      </button>

      {/* Best Sellers Tab */}
      <button
        onClick={() => onSelectTab('sweets')}
        className={`flex flex-col items-center space-y-1 transition-colors ${
          currentCategory === 'sweets' ? 'text-[#4B0808] font-bold' : 'text-[#54221A]/70 hover:text-[#4B0808]'
        }`}
      >
        <Award className="w-4 h-4 text-[#D9A441]" />
        <span className="text-[11px] tracking-tight">Best Sellers</span>
      </button>

    </nav>
  );
};
