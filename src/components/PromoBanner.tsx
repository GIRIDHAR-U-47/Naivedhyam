import React, { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { brandConfig } from '../config/brand';

interface PromoBannerProps {
  onCtaClick?: () => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = () => {
  const [activeDot, setActiveDot] = useState(0);

  const whatsappInquiryUrl = `https://wa.me/${brandConfig.whatsappNumber}?text=${encodeURIComponent('Namaskaram! I would like to claim the WhatsApp Exclusive offer on traditional sweets.')}`;

  return (
    <section className="px-3 sm:px-4 py-2 max-w-6xl mx-auto">
      {/* WhatsApp Ordering Exclusive Card matching reference */}
      <a
        href={whatsappInquiryUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block group"
      >
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#2A0303] via-[#420606] to-[#2A0303] text-[#FFF7E8] p-3 sm:p-4 border-2 border-[#D9A441] shadow-maroon-sm group-hover:border-[#F2C45E] transition-all">
          
          <div className="grid grid-cols-12 gap-3 items-center">
            
            {/* Left Content */}
            <div className="col-span-8 sm:col-span-9 space-y-1">
              <div className="text-[10px] sm:text-xs font-semibold text-[#F2C45E] tracking-wide uppercase">
                WhatsApp Ordering Exclusive —
              </div>
              <h3 className="text-xs sm:text-sm md:text-base font-bold text-[#FFFDF9] leading-snug">
                Get free Traditional Sweets on orders above <span className="font-sans font-extrabold">₹1000</span>!
              </h3>
              <div className="inline-flex items-center space-x-1 text-[11px] sm:text-xs font-semibold text-[#F2C45E] group-hover:underline pt-0.5">
                <span>Order on WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#F2C45E] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Right Product Gift Box with Green WhatsApp Icon */}
            <div className="col-span-4 sm:col-span-3 flex justify-end">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-[#D9A441]/50 bg-[#350505] shadow-xs">
                <img
                  src="/assets/gift-box.jpg"
                  alt="WhatsApp Exclusive Festive Box"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                
                {/* Floating WhatsApp Green Badge on top-right of image */}
                <div className="absolute top-1 right-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-md border border-white">
                  <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-white" />
                </div>
              </div>
            </div>

          </div>

        </div>
      </a>

      {/* Carousel Pagination Dots Indicator (matching reference) */}
      <div className="flex justify-center items-center space-x-1.5 mt-2.5">
        <button
          onClick={() => setActiveDot(0)}
          className={`h-1.5 rounded-full transition-all ${
            activeDot === 0 ? 'w-6 bg-[#4B0808]' : 'w-1.5 bg-[#D9A441]/40'
          }`}
          aria-label="Slide 1"
        />
        <button
          onClick={() => setActiveDot(1)}
          className={`h-1.5 rounded-full transition-all ${
            activeDot === 1 ? 'w-6 bg-[#4B0808]' : 'w-1.5 bg-[#D9A441]/40'
          }`}
          aria-label="Slide 2"
        />
        <button
          onClick={() => setActiveDot(2)}
          className={`h-1.5 rounded-full transition-all ${
            activeDot === 2 ? 'w-6 bg-[#4B0808]' : 'w-1.5 bg-[#D9A441]/40'
          }`}
          aria-label="Slide 3"
        />
        <button
          onClick={() => setActiveDot(3)}
          className={`h-1.5 rounded-full transition-all ${
            activeDot === 3 ? 'w-6 bg-[#4B0808]' : 'w-1.5 bg-[#D9A441]/40'
          }`}
          aria-label="Slide 4"
        />
      </div>

    </section>
  );
};
