import React from 'react';
import { MessageCircle, Phone, Clock, MapPin, Instagram, Heart } from 'lucide-react';
import { brandConfig } from '../config/brand';
import { PolicyType } from './PolicyModal';

interface FooterProps {
  onOpenPolicy: (type: PolicyType) => void;
  onOpenStory: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenPolicy,
  onOpenStory,
}) => {
  return (
    <footer className="bg-[#350505] text-[#FFF7E8] border-t-2 border-[#D9A441] pt-10 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#D9A441]/25">

          {/* Brand Info & Logo */}
          <div className="md:col-span-5 text-center md:text-left flex flex-col items-center md:items-start">
            <div className="p-2 bg-[#4B0808]/80 rounded-xl border border-[#D9A441]/40 mb-3 inline-block">
              <img
                src="/assets/logo.png"
                alt="Naivedhyam Logo"
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </div>

            <p className="font-serif italic text-base text-[#F2C45E] mb-2">
              "{brandConfig.tagline}"
            </p>

            <p className="text-xs text-[#FFF7E8]/75 leading-relaxed max-w-sm mb-4">
              Handcrafting traditional South Indian sweets and savoury karam using pure desi ghee and time-honoured heritage recipes. Prepared fresh daily for festive sharing.
            </p>

            {/* Direct WhatsApp CTA */}
            <a
              href={`https://wa.me/${brandConfig.whatsappNumber}?text=${encodeURIComponent('Namaskaram Naivedhyam team! I have a question regarding an order.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-[#25D366] hover:bg-[#20BD5A] text-white py-2 px-4 rounded-xl text-xs font-semibold shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Direct WhatsApp Help</span>
            </a>
          </div>


          {/* Contact & Hours */}
          <div className="md:col-span-4 text-center md:text-left space-y-2.5">
            <h4 className="font-serif font-bold text-base text-[#F2C45E] tracking-wide mb-3 uppercase">
              Store & Delivery
            </h4>

            <div className="flex items-center justify-center md:justify-start space-x-2 text-xs text-[#FFF7E8]/90 font-sans">
              <Phone className="w-4 h-4 text-[#D9A441] shrink-0" />
              <span>{brandConfig.displayPhone}</span>
            </div>

            <div className="flex items-center justify-center md:justify-start space-x-2 text-xs text-[#FFF7E8]/80 font-sans">
              <Clock className="w-4 h-4 text-[#D9A441] shrink-0" />
              <span>{brandConfig.businessHours}</span>
            </div>

            <div className="flex flex-col space-y-1 text-xs text-[#FFF7E8]/90 text-center md:text-left pt-1">
              <div className="flex items-start justify-center md:justify-start space-x-2">
                <MapPin className="w-4 h-4 text-[#D9A441] shrink-0 mt-0.5" />
                <span><strong className="text-[#F2C45E]">Shop at:</strong> Kumbakonam (Cloud Kitchen)</span>
              </div>
              <div className="flex items-start justify-center md:justify-start space-x-2 text-[#FFF7E8]">
                <span className="w-4 text-center">🚚</span>
                <span><strong className="text-[#F2C45E]">Delivery:</strong> All over Tamil Nadu</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-center md:justify-start space-x-3">
              <a
                href={brandConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 text-xs text-[#F2C45E] hover:text-white transition-colors"
                aria-label="Instagram profile"
              >
                <Instagram className="w-4 h-4" />
                <span>@naivedhyam.sweets</span>
              </a>
            </div>
          </div>

        </div>

        {/* Policies & Copyright Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FFF7E8]/60 space-y-3 sm:space-y-0">
          <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-[11px]">
            <button
              onClick={onOpenStory}
              className="hover:text-[#F2C45E] transition-colors"
            >
              Our Heritage Story
            </button>
            <span>•</span>
            <button
              onClick={() => onOpenPolicy('ordering')}
              className="hover:text-[#F2C45E] transition-colors"
            >
              Ordering & Cancellations
            </button>
            <span>•</span>
            <button
              onClick={() => onOpenPolicy('delivery')}
              className="hover:text-[#F2C45E] transition-colors"
            >
              Delivery Terms
            </button>
            <span>•</span>
            <button
              onClick={() => onOpenPolicy('privacy')}
              className="hover:text-[#F2C45E] transition-colors"
            >
              Privacy Policy
            </button>
          </div>

          <div className="flex items-center space-x-1 text-[11px]">
            <span>© {new Date().getFullYear()} Naivedhyam. Handcrafted with</span>
            <Heart className="w-3 h-3 text-[#D9A441] fill-[#D9A441]" />
            <span>in South India.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
