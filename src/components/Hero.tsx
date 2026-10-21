import React from 'react';
import { ArrowRight, Star } from 'lucide-react';

interface HeroProps {
  onShopClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopClick }) => {
  return (
    <section className="px-3 sm:px-4 pt-3 pb-2 max-w-6xl mx-auto">
      {/* Festive Hero Card matching reference image */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#350505] via-[#4B0808] to-[#2B0303] text-[#FFF7E8] border-2 border-[#D9A441]/80 shadow-maroon-md">

        {/* Subtle decorative gold corner motif */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-radial from-[#F2C45E]/15 to-transparent pointer-events-none" />

        <div className="relative z-10 grid grid-cols-12 gap-2 sm:gap-4 p-3.5 sm:p-5 items-center">

          {/* Left Text Column */}
          <div className="col-span-7 sm:col-span-6 flex flex-col justify-between space-y-2">

            {/* Circular Naivedhyam Festive Specials Badge */}
            <div className="inline-flex items-center space-x-1.5 self-start bg-[#230202]/90 border border-[#D9A441] rounded-full px-2.5 py-1 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-[#F2C45E] animate-pulse"></div>
              <div className="text-[10px] sm:text-xs font-bold text-[#F2C45E] tracking-wider uppercase">
                Naivedhyam Festive Specials
              </div>
            </div>

            {/* Eyebrow & Headline */}
            <div>
              <div className="text-xs sm:text-sm font-serif italic text-[#F2C45E] mb-0.5">
                A Taste of Tradition —
              </div>
              <h1 className="text-base sm:text-xl md:text-2xl font-serif font-extrabold text-[#FFFDF9] leading-tight drop-shadow-sm">
                Save Up to <span className="text-[#F2C45E] font-sans font-extrabold">₹650 OFF</span> on Diwali Combos.
              </h1>
              <p className="text-[10px] sm:text-xs text-[#FFF7E8]/85 leading-snug mt-1 hidden xs:block">
                Made for sharing, gifting and celebrating together.
              </p>
            </div>

            {/* Shop Now Yellow/Gold Button */}
            <div className="pt-1">
              <button
                onClick={onShopClick}
                className="inline-flex items-center space-x-1.5 bg-[#F2C45E] hover:bg-[#E4B655] text-[#350505] px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#F2C45E]"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </div>

          </div>

          {/* Right Illustration & Trust Badge */}
          <div className="col-span-5 sm:col-span-6 relative flex flex-col items-end justify-center">

            {/* Trust Badge at top right */}
            <div className="absolute -top-1 right-0 z-20 bg-white/95 text-[#350505] px-2 py-0.5 rounded-full border border-[#D9A441] shadow-xs flex items-center space-x-1 text-[9px] sm:text-[11px] font-bold">
              <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
              <span>Trusted by Families</span>
            </div>

            {/* Heartwarming Character Illustration */}
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-[#D9A441]/50 shadow-md bg-[#230202] mt-3 sm:mt-2">
              <img
                src="/assets/hero_family_sweets.jpg"
                alt="Naivedhyam Family Festive Celebration"
                className="w-full h-full object-cover object-center"
                loading="eager"
              />

              {/* Soft gold gradient overlay edge */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#350505]/40 via-transparent to-transparent pointer-events-none" />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
