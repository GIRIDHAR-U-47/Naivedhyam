import React, { useState } from 'react';
import { Check, Ban, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  onOpenDetail: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOpenDetail }) => {
  const { addToCart } = useCart();
  // Always keep mark on 1kg by default for all sweets & karam
  const default1kgIndex = product.packSizes.findIndex((p) => p.size === '1kg');
  const initialPackIndex = default1kgIndex !== -1 ? default1kgIndex : (product.defaultPackIndex ?? 0);
  const [selectedPackIndex, setSelectedPackIndex] = useState(initialPackIndex);
  const [justAdded, setJustAdded] = useState(false);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);

  const activePack = product.packSizes[selectedPackIndex] || product.packSizes[0];
  const isOutOfStock = Boolean(
    product.isOutOfStock ||
    product.availability === 'Out of Stock' ||
    !activePack.inStock
  );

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
    if (isOutOfStock) return;
    addToCart(product, activePack.size, activePack.price, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <div
      onClick={() => {
        if (!isOutOfStock) {
          onOpenDetail(product);
        }
      }}
      className={`group rounded-2xl p-2.5 sm:p-3.5 flex flex-col justify-between transition-all duration-200 relative overflow-hidden ${
        isOutOfStock
          ? 'bg-[#F6F3EC] border-gray-300 cursor-not-allowed select-none'
          : 'cursor-pointer bg-[#FFFCF4] border border-[#D9A441]/35 hover:border-[#D9A441] hover:shadow-gold-sm'
      }`}
    >
      {/* Prominent Out of Stock Overlay Badge for blurred cards */}
      {isOutOfStock && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-3 pointer-events-none">
          <div className="bg-[#6A0E0E]/95 text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-xl border border-red-200/40 backdrop-blur-xs flex items-center space-x-1.5">
            <Ban className="w-3.5 h-3.5" />
            <span>Out of Stock</span>
          </div>
        </div>
      )}

      {/* Main card body - Blurred when Out of Stock */}
      <div className={isOutOfStock ? 'filter blur-[2px] opacity-60 grayscale-[35%] pointer-events-none' : ''}>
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
              className={`w-full h-full object-cover transition-transform duration-300 ${
                !isOutOfStock ? 'group-hover:scale-104' : ''
              }`}
              loading="lazy"
            />
          )}

          {/* Badge */}
          {product.badge && (
            <span
              className={`absolute top-2 left-2 z-10 text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-md border shadow-xs ${
                isOutOfStock
                  ? 'bg-red-800 text-white border-red-400/40'
                  : 'bg-[#4B0808]/90 backdrop-blur-xs text-[#F2C45E] border-[#D9A441]/30'
              }`}
            >
              {product.badge}
            </span>
          )}

          {/* Next & Previous Arrow controls on the card if multiple media items */}
          {mediaList.length > 1 && !isOutOfStock && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveMediaIndex((prev) => (prev === 0 ? mediaList.length - 1 : prev - 1));
                }}
                aria-label="Previous media"
                className="absolute left-1.5 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition-all shadow-sm"
              >
                <ChevronLeft className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveMediaIndex((prev) => (prev === mediaList.length - 1 ? 0 : prev + 1));
                }}
                aria-label="Next media"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition-all shadow-sm"
              >
                <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </>
          )}

          {/* Carousel dots if multiple media items */}
          {mediaList.length > 1 && !isOutOfStock && (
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
        <h3
          className={`font-bold text-sm sm:text-base leading-snug line-clamp-1 mb-1 ${
            isOutOfStock
              ? 'text-gray-600'
              : 'text-[#350505] group-hover:text-[#4B0808] transition-colors'
          }`}
        >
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
                disabled={isOutOfStock}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPackIndex(idx);
                }}
                className={`py-1 px-1 rounded-lg text-center text-[11px] sm:text-xs font-bold transition-all border ${
                  isOutOfStock
                    ? 'bg-gray-100 text-gray-400 border-gray-300'
                    : isSelected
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

      {/* Bottom Section: Discount, Price & CTA Button */}
      <div className="pt-2 border-t border-[#D9A441]/20 mt-2 flex flex-col space-y-2">
        <div className={isOutOfStock ? 'filter blur-[1.5px] opacity-60 grayscale-[35%]' : ''}>
          {/* Discount Tag */}
          <div
            className={`text-[11px] sm:text-xs font-extrabold tracking-wide uppercase ${
              isOutOfStock ? 'text-gray-500' : 'text-[#005A43]'
            }`}
          >
            {isOutOfStock ? 'UNAVAILABLE' : `${discountPercent}% OFF`}
          </div>

          {/* Price Row: Original Price (Strikethrough) & Discounted Selling Price */}
          <div className="flex items-center space-x-2 font-sans mt-0.5">
            {activePack.originalPrice && (
              <span className="text-gray-400 line-through font-normal text-xs sm:text-sm decoration-gray-400">
                Rs. {activePack.originalPrice}
              </span>
            )}
            <span
              className={`font-extrabold text-base sm:text-lg tracking-tight ${
                isOutOfStock ? 'text-gray-500' : 'text-[#4B0808]'
              }`}
            >
              Rs. {activePack.price}
            </span>
          </div>
        </div>

        {/* CTA Button: Add to Cart (Active) vs Out of Stock (Disabled) */}
        {isOutOfStock ? (
          <button
            type="button"
            disabled
            aria-label={`${product.name} is out of stock`}
            className="w-full py-2 sm:py-2.5 px-4 rounded-full font-bold text-xs sm:text-sm bg-gray-200 text-gray-500 border border-gray-300 cursor-not-allowed shadow-none flex items-center justify-center space-x-1"
          >
            <Ban className="w-3.5 h-3.5" />
            <span>Out of stock</span>
          </button>
        ) : (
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
        )}
      </div>
    </div>
  );
};
