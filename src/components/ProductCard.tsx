import React, { useState } from 'react';
import { Check, Ban, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { brandConfig } from '../config/brand';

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
    brandConfig.ordersClosedTemporarily ||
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
      onClick={() => onOpenDetail(product)}
      className="group rounded-2xl p-2.5 sm:p-3.5 flex flex-col justify-between transition-all duration-200 relative overflow-hidden cursor-pointer bg-[#FFFCF4] border border-[#D9A441]/35 hover:border-[#D9A441] hover:shadow-gold-sm"
    >
      {/* Main card body - Clean, vibrant, and fully viewable */}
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
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-104"
              loading="lazy"
            />
          )}

          {/* Badge: Best Seller / Royal / etc */}
          {product.badge && (
            <span className="absolute top-2 left-2 z-10 text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-md border shadow-xs bg-[#4B0808]/90 backdrop-blur-xs text-[#F2C45E] border-[#D9A441]/30">
              {product.badge}
            </span>
          )}

          {/* Out of Stock status pill in top right corner */}
          {isOutOfStock && (
            <span className="absolute top-2 right-2 z-10 text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#4B0808]/95 text-[#F2C45E] border border-[#D9A441]/60 shadow-md backdrop-blur-xs flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
              <span>Out of Stock</span>
            </span>
          )}

          {/* Next & Previous Arrow controls on the card if multiple media items */}
          {mediaList.length > 1 && (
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
        <h3 className="font-bold text-sm sm:text-base leading-snug line-clamp-1 mb-1 text-[#350505] group-hover:text-[#4B0808] transition-colors">
          {product.name}
        </h3>

        {/* Short description */}
        <p className="text-[11px] text-[#54221A]/70 line-clamp-1 mb-2 font-normal">
          {product.shortDescription}
        </p>

        {/* 3 Pack Size Options: 250g, 500g, 1kg - Clickable so users can view prices */}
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

      {/* Bottom Section: Discount, Price & View/Out of Stock Display */}
      <div className="pt-2 border-t border-[#D9A441]/20 mt-2 flex flex-col space-y-2">
        <div>
          {/* Discount Tag */}
          <div className="text-[11px] sm:text-xs font-extrabold tracking-wide uppercase text-[#005A43]">
            {discountPercent}% OFF
          </div>

          {/* Price Row: Original Price (Strikethrough) & Discounted Selling Price */}
          <div className="flex items-center space-x-2 font-sans mt-0.5">
            {activePack.originalPrice && (
              <span className="text-gray-400 line-through font-normal text-xs sm:text-sm decoration-gray-400">
                Rs. {activePack.originalPrice}
              </span>
            )}
            <span className="font-extrabold text-base sm:text-lg tracking-tight text-[#4B0808]">
              Rs. {activePack.price}
            </span>
          </div>
        </div>

        {/* Action Button: Out of Stock (with Orders Closed Temporarily note) vs Add to Cart */}
        {isOutOfStock ? (
          <div className="flex flex-col space-y-1">
            <button
              type="button"
              onClick={() => onOpenDetail(product)}
              aria-label={`View ${product.name} details. Out of stock - Orders are closed temporarily.`}
              className="w-full py-2 px-3 rounded-full bg-[#FFF3E0] hover:bg-[#FFE8CC] text-[#8C2E0B] border border-[#E8851B]/40 shadow-xs transition-colors flex flex-col items-center justify-center cursor-pointer"
            >
              <div className="flex items-center space-x-1.5 font-bold text-xs sm:text-sm">
                <Ban className="w-3.5 h-3.5 text-[#E8851B]" />
                <span className="uppercase tracking-wide">Out of Stock</span>
              </div>
              <span className="text-[10px] text-[#A73703] font-medium leading-tight">
                Orders are closed temporarily
              </span>
            </button>
            <div className="flex items-center justify-center space-x-1 text-[10px] text-[#54221A]/60 font-medium">
              <Eye className="w-3 h-3 text-[#D9A441]" />
              <span>Tap to view details & photos</span>
            </div>
          </div>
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
