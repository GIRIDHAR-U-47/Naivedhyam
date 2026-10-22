import React, { useState } from 'react';
import { Check, Play } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  onOpenDetail: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOpenDetail }) => {
  const { addToCart } = useCart();
  const [selectedPackIndex, setSelectedPackIndex] = useState(product.defaultPackIndex || 0);
  const [justAdded, setJustAdded] = useState(false);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);

  const activePack = product.packSizes[selectedPackIndex] || product.packSizes[0];

  const discountPercent = activePack.originalPrice
    ? Math.round(((activePack.originalPrice - activePack.price) / activePack.originalPrice) * 100)
    : 20;

  const mediaList =
    product.media && product.media.length > 0
      ? product.media
      : [{ type: 'image' as const, url: product.image }];

  const currentMedia = mediaList[activeMediaIndex] || mediaList[0];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, activePack.size, activePack.price, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <div
      onClick={() => onOpenDetail(product)}
      className="group cursor-pointer bg-[#FFFCF4] border border-[#D9A441]/35 hover:border-[#D9A441] rounded-2xl p-2.5 sm:p-3.5 flex flex-col justify-between transition-all duration-200 hover:shadow-gold-sm relative overflow-hidden"
    >
      <div>
        {/* Product Media (Image or Video preview) */}
        <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#FFF7E8] border border-[#D9A441]/20 mb-2.5">
          {currentMedia.type === 'video' ? (
            <video
              src={currentMedia.url}
              className="w-full h-full object-cover"
              muted
              autoPlay
              loop
              playsInline
            />
          ) : (
            <img
              src={currentMedia.url}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-300"
              loading="lazy"
            />
          )}

          {/* Badge */}
          {product.badge && (
            <span className="absolute top-2 left-2 z-10 bg-[#4B0808]/90 backdrop-blur-xs text-[#F2C45E] text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-md border border-[#D9A441]/30 shadow-xs">
              {product.badge}
            </span>
          )}

          {/* Video indicator tag / button */}
          {product.video && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const vIdx = mediaList.findIndex((m) => m.type === 'video');
                if (vIdx !== -1) {
                  setActiveMediaIndex(vIdx);
                } else {
                  onOpenDetail(product);
                }
              }}
              className="absolute top-2 right-2 z-10 bg-[#350505]/90 hover:bg-[#4B0808] text-[#F2C45E] border border-[#D9A441]/40 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center space-x-1 shadow-xs transition-colors"
            >
              <Play className="w-2.5 h-2.5 fill-[#F2C45E]" />
              <span>Video</span>
            </button>
          )}

          {/* Carousel dots if multiple media items */}
          {mediaList.length > 1 && (
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex items-center space-x-1 bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-full">
              {mediaList.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveMediaIndex(idx);
                  }}
                  aria-label={`View media ${idx + 1}`}
                  className={`transition-all ${
                    activeMediaIndex === idx
                      ? 'w-3 h-1.5 bg-[#F2C45E] rounded-full'
                      : 'w-1.5 h-1.5 bg-white/70 hover:bg-white rounded-full'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Name */}
        <h3 className="font-bold text-sm sm:text-base text-[#350505] leading-snug group-hover:text-[#4B0808] transition-colors line-clamp-1 mb-1">
          {product.name}
        </h3>

        {/* Short description */}
        <p className="text-[11px] text-[#54221A]/70 line-clamp-1 mb-2 font-normal">
          {product.shortDescription}
        </p>

        {/* 3 Pack Size Options: 250g, 500g, 1kg */}
        <div className="grid grid-cols-3 gap-1 sm:gap-1.5 my-2">
          {product.packSizes.map((pack, idx) => {
            const isSelected = selectedPackIndex === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPackIndex(idx);
                }}
                className={`py-1 px-1 rounded-lg text-center text-[11px] sm:text-xs font-bold transition-all border ${
                  isSelected
                    ? 'bg-[#4B0808] text-[#F2C45E] border-[#4B0808] shadow-xs scale-[1.02]'
                    : 'bg-[#FFF7E8] text-[#54221A]/80 border-[#D9A441]/35 hover:border-[#D9A441] hover:bg-[#FFF0D4]'
                }`}
              >
                {pack.size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Section matching User Image: Discount, Strikethrough MRP, Sale Price & Pill Add to Cart */}
      <div className="pt-2 border-t border-[#D9A441]/20 mt-2 flex flex-col space-y-2">
        <div>
          {/* Discount Tag */}
          <div className="text-[11px] sm:text-xs font-extrabold text-[#005A43] tracking-wide uppercase">
            {discountPercent}% OFF
          </div>

          {/* Price Row: Original Price (Strikethrough) & Discounted Selling Price */}
          <div className="flex items-center space-x-2 font-sans mt-0.5">
            {activePack.originalPrice && (
              <span className="text-gray-400 line-through font-normal text-xs sm:text-sm decoration-gray-400">
                Rs. {activePack.originalPrice}
              </span>
            )}
            <span className="font-extrabold text-base sm:text-lg text-[#4B0808] tracking-tight">
              Rs. {activePack.price}
            </span>
          </div>
        </div>

        {/* Pill 'Add to cart' Button matching image */}
        <button
          type="button"
          onClick={handleAddToCart}
          aria-label={`Add ${activePack.size} ${product.name} to cart`}
          className={`w-full py-2 sm:py-2.5 px-4 rounded-full font-medium text-xs sm:text-sm transition-all shadow-xs flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#D9A441] active:scale-[0.98] ${
            justAdded
              ? 'bg-[#25D366] text-white'
              : 'bg-[#E8851B] hover:bg-[#D97706] text-white'
          }`}
        >
          {justAdded ? (
            <span className="flex items-center space-x-1.5 font-semibold">
              <Check className="w-4 h-4 stroke-[2.5]" />
              <span>Added</span>
            </span>
          ) : (
            <span>Add to cart</span>
          )}
        </button>
      </div>
    </div>
  );
};
