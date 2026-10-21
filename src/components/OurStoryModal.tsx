import React from 'react';
import { X, Sparkles, Heart, ShieldCheck, Flame } from 'lucide-react';

interface OurStoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OurStoryModal: React.FC<OurStoryModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg bg-[#FFFCF4] text-[#54221A] rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col animate-slideUp border border-[#D9A441]">
        
        {/* Header with Packaging Motif */}
        <div className="relative bg-[#350505] text-[#FFF7E8] p-5 border-b border-[#D9A441]/40">
          <button
            onClick={onClose}
            aria-label="Close story"
            className="absolute top-3 right-3 p-1 rounded-full text-[#F2C45E] hover:bg-[#4B0808] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center space-x-2 text-xs text-[#F2C45E] tracking-widest uppercase mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
            <span>Beyond Taste, A Tradition</span>
          </div>

          <h2 className="font-serif font-bold text-2xl text-[#FFFCF4]">
            The Story of Naivedhyam
          </h2>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-4 text-xs sm:text-sm text-[#54221A]/85 leading-relaxed">
          
          <div className="w-full h-44 rounded-xl overflow-hidden border border-[#D9A441]/30 relative shadow-sm">
            <img
              src="/assets/packaging-heritage.png"
              alt="Naivedhyam Heritage Packaging Artwork"
              className="w-full h-full object-cover"
            />
          </div>

          <p>
            In traditional Indian culture, <strong className="text-[#4B0808]">Naivedhyam</strong> represents the sacred, pure offering prepared with utmost devotion, gratitude, and uncompromising purity before being shared with loved ones.
          </p>

          <p>
            Rooted in authentic South Indian heritage, Naivedhyam was born out of a desire to revive time-honoured sweet-making traditions. We believe that festive confections should not be hurried or mass-produced with shortcuts and artificial enhancers.
          </p>

          <div className="bg-[#FFF7E8] p-4 rounded-xl border border-[#D9A441]/30 space-y-2">
            <h4 className="font-serif font-bold text-sm text-[#4B0808]">
              Our Heritage Kitchen Principles:
            </h4>
            <div className="grid grid-cols-1 gap-2 pt-1">
              <div className="flex items-center space-x-2">
                <Flame className="w-4 h-4 text-[#D9A441] shrink-0" />
                <span><strong>Pure Desi Ghee Only:</strong> Zero palm oil or artificial fats.</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-[#D9A441] shrink-0" />
                <span><strong>No Maida:</strong> Pure gram flours, rice flours, and wholesome grains.</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="w-4 h-4 text-[#D9A441] shrink-0" />
                <span><strong>Artisanal Daily Batches:</strong> Cooked slow, prepared fresh.</span>
              </div>
            </div>
          </div>

          <p>
            From our celebrated <strong className="text-[#4B0808]">7 Cup Cake</strong> to the golden melt-in-mouth <strong className="text-[#4B0808]">Royal Ghee Mysore Pak</strong> and crunchy hand-pressed <strong className="text-[#4B0808]">Butter Murukku</strong>, every delicacy is prepared to celebrate family milestones and auspicious festivals.
          </p>

          <div className="text-center pt-2">
            <span className="font-serif italic text-base text-[#4B0808]">
              "Beyond Taste, A Tradition."
            </span>
          </div>

        </div>

        {/* Footer */}
        <div className="p-3 bg-[#FFF7E8] border-t border-[#D9A441]/30 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#4B0808] hover:bg-[#641010] text-[#F2C45E] rounded-xl text-xs font-semibold transition-colors"
          >
            Close Story
          </button>
        </div>

      </div>
    </div>
  );
};
