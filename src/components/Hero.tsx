import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Tag, Sparkles } from 'lucide-react';
import { brandConfig } from '../config/brand';

interface HeroProps {
  onShopClick: () => void;
}

interface BannerSlide {
  id: string;
  badge: string;
  tagline: string;
  name: string;
  price: number;
  originalPrice: number;
  unit: string;
  savePercent: number;
  image: string;
}

const slides: BannerSlide[] = [
  {
    id: '7-cup-cake',
    badge: '⭐ Iconic Best Seller',
    tagline: 'Melt-in-mouth 7 measures ghee delicacy',
    name: '7 Cup Cake',
    price: 200,
    originalPrice: 250,
    unit: '250g',
    savePercent: 20,
    image: '/assets/7cup cake/1.png',
  },
  {
    id: 'kaju-katli',
    badge: '👑 Festive Special',
    tagline: 'Handpicked cashew diamond confection',
    name: 'Kaju Katli',
    price: 275,
    originalPrice: 345,
    unit: '250g',
    savePercent: 20,
    image: '/assets/Kaju katli/1.png',
  },
  {
    id: 'mixture',
    badge: '🔥 Tea-Time Hit',
    tagline: 'Royal crunchy mixture with nuts & spices',
    name: 'Mixture',
    price: 165,
    originalPrice: 205,
    unit: '250g',
    savePercent: 20,
    image: '/assets/Spl Mixture/1.png',
  },
  {
    id: 'rava-ladoo',
    badge: '✨ Heritage Favourite',
    tagline: 'Fine roasted semolina with cashews & raisins',
    name: 'Rava Ladoo',
    price: 175,
    originalPrice: 220,
    unit: '250g',
    savePercent: 20,
    image: '/assets/rava ladoo/1.png',
  },
  {
    id: 'mullu-murukku',
    badge: '🔥 Super Crispy',
    tagline: 'Signature star-spiky crunch seasoned with cumin',
    name: 'Mullu Murukku',
    price: 150,
    originalPrice: 190,
    unit: '250g',
    savePercent: 20,
    image: '/assets/Mullu Murukku/1.png',
  },
  {
    id: 'payatham-laddu',
    badge: '🌿 Pure Desi Ghee',
    tagline: 'Nutritious golden moong dal sweet spheres',
    name: 'Payatham Laddu',
    price: 200,
    originalPrice: 250,
    unit: '250g',
    savePercent: 20,
    image: '/assets/Payatham Laddu/1.png',
  },
  {
    id: 'thenkuzhal-murukku',
    badge: '🪔 Festive Must',
    tagline: 'Ivory-white spiral murukku with fresh butter',
    name: 'Thenkuzhal Murukku',
    price: 150,
    originalPrice: 190,
    unit: '250g',
    savePercent: 20,
    image: '/assets/Thenkuzhal Murukku/1.png',
  },
  {
    id: 'omapodi',
    badge: '🌿 Pure Omam Sev',
    tagline: 'Crispy delicate carom seed digestive sev',
    name: 'Omapodi',
    price: 125,
    originalPrice: 155,
    unit: '250g',
    savePercent: 20,
    image: '/assets/Omapodi/1.png',
  },
];

export const Hero: React.FC<HeroProps> = ({ onShopClick }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Automatic slideshow interval
  useEffect(() => {
    if (isPaused) return;

    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3800);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused]);

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const active = slides[currentSlide];

  return (
    <section className="px-3 sm:px-4 pt-3 pb-2 max-w-6xl mx-auto">
      {/* Moving Showcase Banner Container */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#2B0303] via-[#4A0808] to-[#250202] text-[#FFF7E8] border-2 border-[#D9A441] shadow-maroon-md group select-none"
      >
        {/* Subtle decorative gold corner motif */}
        <div className="absolute top-0 right-0 w-44 h-44 bg-radial from-[#F2C45E]/20 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-radial from-[#F2C45E]/10 to-transparent pointer-events-none" />

        <div className="relative z-10 grid grid-cols-12 gap-2 sm:gap-4 p-3.5 sm:p-5 items-center min-h-[175px] sm:min-h-[220px]">

          {/* Left Text & Offer Column */}
          <div className="col-span-7 sm:col-span-7 flex flex-col justify-between space-y-1.5 sm:space-y-2.5">

            {/* Top Marketing Pill Badge */}
            <div className="inline-flex items-center space-x-1.5 self-start bg-[#1C0202]/90 border border-[#D9A441] rounded-full px-2.5 py-0.5 sm:py-1 shadow-sm">
              <Sparkles className="w-2.5 h-2.5 text-[#F2C45E] animate-pulse" />
              <span className="text-[10px] sm:text-xs font-bold text-[#F2C45E] tracking-wider uppercase">
                {active.badge}
              </span>
            </div>

            {/* Product Title & Tagline */}
            <div>
              <div className="text-[11px] sm:text-xs font-serif italic text-[#F2C45E] line-clamp-1">
                {active.tagline}
              </div>
              <h2 className="text-base sm:text-xl md:text-2xl font-serif font-extrabold text-[#FFFDF9] leading-tight drop-shadow-sm line-clamp-1 mt-0.5">
                {active.name}
              </h2>
            </div>

            {/* Marketing Offered Rate Display */}
            <div className="pt-0.5">
              <div className="text-[10px] sm:text-xs uppercase font-extrabold text-[#F2C45E] tracking-wider flex items-center space-x-1">
                <Tag className="w-3 h-3 text-[#25D366]" />
                <span className="text-[#25D366]">Special Festive Rate</span>
              </div>

              <div className="flex items-baseline space-x-2 mt-0.5 font-sans">
                <span className="text-lg sm:text-2xl md:text-3xl font-extrabold text-[#F2C45E] tracking-tight">
                  ₹{active.price}
                </span>
                <span className="text-xs sm:text-sm text-gray-400 line-through font-normal">
                  ₹{active.originalPrice}
                </span>
                <span className="text-[11px] sm:text-xs text-[#FFF7E8]/80 font-medium">
                  / {active.unit}
                </span>
                <span className="text-[10px] sm:text-xs font-extrabold text-[#25D366] bg-[#0A3D24] px-1.5 py-0.5 rounded border border-[#25D366]/40 hidden xs:inline-block">
                  {active.savePercent}% OFF
                </span>
              </div>
            </div>

            {/* Shop / View CTA Button */}
            <div className="pt-1 flex items-center space-x-2">
              <button
                type="button"
                onClick={onShopClick}
                className="inline-flex items-center space-x-1.5 bg-[#F2C45E] hover:bg-[#E4B655] text-[#350505] px-3.5 py-1.5 sm:px-5 sm:py-2 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#F2C45E]"
              >
                <span>{brandConfig.ordersClosedTemporarily ? 'Browse Menu' : 'Order Now'}</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
              {brandConfig.ordersClosedTemporarily && (
                <span className="text-[10px] sm:text-xs text-[#F2C45E]/90 bg-[#1C0202]/80 px-2 py-1 rounded-lg border border-[#D9A441]/40 font-medium">
                  Orders closed temporarily
                </span>
              )}
            </div>

          </div>

          {/* Right Product Image with Discount Tag */}
          <div className="col-span-5 sm:col-span-5 relative flex flex-col items-end justify-center">

            {/* Top Right Save Tag */}
            <div className="absolute -top-1.5 right-0 z-20 bg-[#005A43] text-white px-2 py-0.5 rounded-full border border-emerald-300 shadow-md text-[9px] sm:text-[11px] font-extrabold uppercase tracking-wide">
              Save {active.savePercent}%
            </div>

            {/* High-Resolution Product Showcase Frame */}
            <div className="relative w-full aspect-square max-w-[140px] sm:max-w-[200px] rounded-2xl overflow-hidden border-2 border-[#D9A441]/70 shadow-lg bg-[#1C0202] mt-2">
              <img
                key={active.id}
                src={active.image}
                alt={active.name}
                className="w-full h-full object-cover animate-fadeIn"
                loading="eager"
              />

              {/* Gradient lighting overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B0303]/40 via-transparent to-transparent pointer-events-none" />
            </div>

          </div>

        </div>

        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Previous product offer"
          className="absolute left-1.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/40 hover:bg-black/70 text-[#F2C45E] flex items-center justify-center transition-all opacity-70 group-hover:opacity-100 border border-[#D9A441]/40"
        >
          <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
        </button>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={goToNext}
          aria-label="Next product offer"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/40 hover:bg-black/70 text-[#F2C45E] flex items-center justify-center transition-all opacity-70 group-hover:opacity-100 border border-[#D9A441]/40"
        >
          <ChevronRight className="w-4 h-4 stroke-[2.5]" />
        </button>

        {/* Bottom Pagination Dots */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-1.5 bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-full border border-[#D9A441]/30">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to ${slide.name}`}
              className={`h-1.5 rounded-full transition-all ${currentSlide === idx
                  ? 'w-5 bg-[#F2C45E]'
                  : 'w-1.5 bg-white/50 hover:bg-white'
                }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
