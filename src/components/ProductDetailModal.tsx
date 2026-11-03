import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, ShoppingBag, Check, Play, ChevronLeft, ChevronRight, Ban, AlertCircle, MessageCircle } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { brandConfig } from '../config/brand';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const [selectedPackIndex, setSelectedPackIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);

  useEffect(() => {
    if (product) {
      const default1kgIndex = product.packSizes.findIndex((p) => p.size === '1kg');
      const initialPackIndex = default1kgIndex !== -1 ? default1kgIndex : (product.defaultPackIndex ?? 0);
      setSelectedPackIndex(initialPackIndex);
      setQuantity(1);
      setIsAdded(false);
      setActiveMediaIndex(0);
    }
  }, [product]);

  if (!product) return null;

  const selectedPack = product.packSizes[selectedPackIndex] || product.packSizes[0];
  const isOutOfStock = Boolean(
    brandConfig.ordersClosedTemporarily ||
    product.isOutOfStock ||
    product.availability === 'Out of Stock' ||
    !selectedPack.inStock
  );
  const totalPrice = selectedPack.price * quantity;

  const mediaList =
    product.media && product.media.length > 0
      ? product.media
      : [{ type: 'image' as const, url: product.image }];

  const currentMedia = mediaList[activeMediaIndex] || mediaList[0];

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, selectedPack.size, selectedPack.price, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sheet / Modal Container */}
      <div className="relative w-full sm:max-w-md bg-[#FFFCF4] text-[#54221A] rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col animate-slideUp border border-[#D9A441]/40">
        
        {/* Sticky Close Button */}
        <button
          onClick={onClose}
          aria-label="Close product view"
          className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/40 text-white hover:bg-black/60 flex items-center justify-center transition-colors shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-4">
          
          {/* Main Media (Image or Video) */}
          <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#FFF7E8] border border-[#D9A441]/30 relative">
            {currentMedia.type === 'video' ? (
              <video
                src={currentMedia.url}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-cover bg-black"
              />
            ) : (
              <img
                src={currentMedia.url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            )}
            {product.badge && (
              <span className="absolute top-3 left-3 bg-[#4B0808] text-[#F2C45E] text-xs font-semibold px-2.5 py-1 rounded-md border border-[#D9A441]/40 shadow-sm z-10">
                {product.badge}
              </span>
            )}
            {isOutOfStock && (
              <span className="absolute top-3 right-12 z-10 bg-[#4B0808]/90 text-[#F2C45E] text-xs font-bold px-3 py-1 rounded-full border border-[#D9A441]/50 shadow-md backdrop-blur-xs flex items-center space-x-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                <span>Out of Stock</span>
              </span>
            )}

            {/* Next and Previous Arrow Buttons on the photo */}
            {mediaList.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveMediaIndex((prev) => (prev === 0 ? mediaList.length - 1 : prev - 1));
                  }}
                  aria-label="Previous photo"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition-all shadow-lg active:scale-90 border border-white/30 backdrop-blur-xs cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveMediaIndex((prev) => (prev === mediaList.length - 1 ? 0 : prev + 1));
                  }}
                  aria-label="Next photo"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition-all shadow-lg active:scale-90 border border-white/30 backdrop-blur-xs cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5 stroke-[2.5]" />
                </button>
                <div className="absolute bottom-2.5 right-2.5 z-20 bg-black/65 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-white/20 shadow-xs pointer-events-none">
                  {activeMediaIndex + 1} / {mediaList.length}
                </div>
              </>
            )}
          </div>

          {/* Media Thumbnails if multiple media items */}
          {mediaList.length > 1 && (
            <div className="flex items-center space-x-2 overflow-x-auto pb-1">
              {mediaList.map((m, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveMediaIndex(idx)}
                  className={`relative w-14 h-14 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                    activeMediaIndex === idx
                      ? 'border-[#4B0808] ring-2 ring-[#D9A441] scale-102'
                      : 'border-[#D9A441]/40 opacity-70 hover:opacity-100'
                  }`}
                >
                  {m.type === 'video' ? (
                    <div className="w-full h-full bg-[#350505] flex flex-col items-center justify-center text-white">
                      <Play className="w-4 h-4 fill-[#F2C45E] text-[#F2C45E]" />
                      <span className="text-[9px] font-bold text-[#F2C45E]">Video</span>
                    </div>
                  ) : (
                    <img src={m.url} alt="" className="w-full h-full object-cover" />
                  )}
                </button>
              ))}
            </div>
          )}

          {/* Title & Category */}
          <div>
            <div className="flex items-center justify-between text-xs text-[#54221A]/70 mb-1">
              <span className="uppercase tracking-wider font-medium text-[#4B0808]">
                {product.categoryLabel}
              </span>
              <span className={isOutOfStock ? 'text-[#8C2E0B] font-bold' : 'text-[#25D366] font-medium'}>
                ● {isOutOfStock ? 'Out of Stock (Orders Closed)' : product.availability}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#350505]">
              {product.name}
            </h2>

            <p className="mt-2 text-xs sm:text-sm text-[#54221A]/85 leading-relaxed font-normal">
              {product.fullDescription}
            </p>
          </div>

          {/* Out of Stock Alert Banner */}
          {isOutOfStock && (
            <div className="p-3 sm:p-3.5 rounded-xl bg-[#FFF3E0] border border-[#E8851B]/40 flex items-start space-x-2.5 shadow-xs">
              <AlertCircle className="w-4 h-4 text-[#E8851B] shrink-0 mt-0.5" />
              <div className="text-xs text-[#54221A] space-y-0.5">
                <span className="font-bold text-[#8C2E0B] text-xs sm:text-sm block">
                  Out of Stock — Orders Are Closed Temporarily
                </span>
                <span className="text-[#54221A]/85 leading-relaxed block">
                  We are not taking new orders at this time. You are welcome to browse our traditional menu, pack sizes, and pricing!
                </span>
              </div>
            </div>
          )}

          {/* Pack Size Selector - Viewable for all customers */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#4B0808] mb-2">
              Select Pack Size:
            </label>
            <div className="grid grid-cols-1 gap-2">
              {product.packSizes.map((pack, idx) => {
                const isSelected = selectedPackIndex === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedPackIndex(idx)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'border-[#4B0808] bg-[#FFF7E8] ring-1 ring-[#4B0808] shadow-xs'
                        : 'border-[#D9A441]/40 bg-[#FFFDF9] hover:border-[#D9A441]'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          isSelected ? 'border-[#4B0808] bg-[#4B0808]' : 'border-gray-400'
                        }`}
                      >
                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-[#F2C45E]" />}
                      </div>
                      <span className="text-sm font-medium text-[#350505]">{pack.size}</span>
                    </div>
                    <div className="flex items-center space-x-2 font-sans">
                      {pack.originalPrice && (
                        <span className="text-gray-400 line-through text-xs font-normal">
                          Rs. {pack.originalPrice}
                        </span>
                      )}
                      <span className="font-extrabold text-sm sm:text-base text-[#4B0808]">
                        Rs. {pack.price}
                      </span>
                      <span className="text-[10px] font-bold text-[#005A43] bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                        {pack.originalPrice ? Math.round(((pack.originalPrice - pack.price) / pack.originalPrice) * 100) : 20}% OFF
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center justify-between py-2 border-t border-b border-[#D9A441]/20">
            <span className="text-xs sm:text-sm font-medium text-[#54221A]">Quantity:</span>
            {isOutOfStock ? (
              <span className="text-xs font-semibold text-[#8C2E0B] bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                Ordering paused
              </span>
            ) : (
              <div className="flex items-center space-x-3 bg-[#FFF7E8] border border-[#D9A441]/40 rounded-xl p-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 rounded-lg bg-[#FFFCF4] flex items-center justify-center text-[#4B0808] hover:bg-[#FFFDF9] active:scale-95 transition-all shadow-xs"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-6 text-center font-sans font-extrabold text-sm text-[#350505]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-8 h-8 rounded-lg bg-[#FFFCF4] flex items-center justify-center text-[#4B0808] hover:bg-[#FFFDF9] active:scale-95 transition-all shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {product.isDemoData && (
            <p className="text-[11px] text-[#54221A]/60 italic text-center">
              Sample catalogue entry. Prices & availability will be verified upon order request.
            </p>
          )}

        </div>

        {/* Bottom CTA Bar */}
        <div className="p-4 bg-[#FFF7E8] border-t border-[#D9A441]/30">
          {isOutOfStock ? (
            <div className="space-y-2">
              <button
                type="button"
                disabled
                className="w-full py-2.5 px-4 rounded-xl font-bold text-sm bg-stone-200 text-stone-600 border border-stone-300 cursor-not-allowed flex flex-col items-center justify-center shadow-none"
              >
                <div className="flex items-center space-x-1.5 font-bold">
                  <Ban className="w-4 h-4 text-[#8C2E0B]" />
                  <span className="text-[#8C2E0B]">Out of Stock</span>
                </div>
                <span className="text-[11px] text-stone-600 font-medium leading-tight">
                  Orders are closed temporarily
                </span>
              </button>
              <a
                href={`https://wa.me/${brandConfig.whatsappNumber}?text=${encodeURIComponent(
                  `Namaskaram! I was viewing ${product.name} on Naivedhyam. When will orders reopen for this item?`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#20ba5a] text-white transition-all shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Inquire on WhatsApp for Next Batch</span>
              </a>
            </div>
          ) : (
            <button
              onClick={handleAddToCart}
              disabled={isAdded}
              className={`w-full py-3.5 px-4 rounded-xl font-medium text-sm sm:text-base flex items-center justify-center space-x-2 transition-all shadow-maroon-sm focus:outline-none focus:ring-2 focus:ring-[#D9A441] ${
                isAdded
                  ? 'bg-[#25D366] text-white'
                  : 'bg-gradient-to-r from-[#4B0808] to-[#350505] hover:from-[#641010] hover:to-[#4B0808] text-[#F2C45E]'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-5 h-5 stroke-[2.5]" />
                  <span>Added to Cart!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 text-[#F2C45E]" />
                  <span>Add to Cart • <span className="font-sans font-bold">₹{totalPrice}</span></span>
                </>
              )}
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
