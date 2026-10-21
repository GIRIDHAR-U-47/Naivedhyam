import React from 'react';
import { Sparkles, ShieldCheck, Heart, Award } from 'lucide-react';
import { brandPillars } from '../config/brand';

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-4 h-4 text-[#D9A441]" />,
  ShieldCheck: <ShieldCheck className="w-4 h-4 text-[#D9A441]" />,
  Heart: <Heart className="w-4 h-4 text-[#D9A441]" />,
  Award: <Award className="w-4 h-4 text-[#D9A441]" />,
};

export const BrandPillars: React.FC = () => {
  return (
    <section className="bg-[#FFFDF9] border-b border-[#D9A441]/20 py-4 sm:py-5">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {brandPillars.map((pillar, index) => (
            <div
              key={index}
              className="flex items-center space-x-2.5 p-2.5 rounded-xl bg-[#FFF7E8]/70 border border-[#D9A441]/25 hover:border-[#D9A441]/50 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-[#4B0808]/10 border border-[#D9A441]/40 flex items-center justify-center shrink-0">
                {iconMap[pillar.icon]}
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-semibold text-[#4B0808] truncate font-serif tracking-wide sm:text-sm">
                  {pillar.title}
                </h4>
                <p className="text-[10px] text-[#54221A]/80 truncate">
                  {pillar.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
