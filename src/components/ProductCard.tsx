import React, { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  onOpenDetail: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOpenDetail }) => {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const defaultPack = product.packSizes[product.defaultPackIndex] || product.packSizes[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, defaultPack.size, defaultPack.price, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <div
      onClick={() => onOpenDetail(product)}
      className="group cursor-pointer bg-[#FFFCF4] border border-[#D9A441]/35 hover:border-[#D9A441] rounded-2xl p-2.5 sm:p-3 flex flex-col justify-between transition-all duration-200 hover:shadow-gold-sm relative overflow-hidden"
    >
      <div>
        {/* Product Image */}
        <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#FFF7E8] border border-[#D9A441]/20 mb-2">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-300"
            loading="lazy"
          />
        </div>

        {/* Product Name in Bold */}
        <h3 className="font-bold text-sm sm:text-base text-[#350505] leading-snug group-hover:text-[#4B0808] transition-colors line-clamp-1 mb-1">
          {product.name}
        </h3>
      </div>

      {/* Grams, Price (Clear Numeric Font), and +1 Add button */}
      <div className="pt-2 border-t border-[#D9A441]/20 flex items-center justify-between mt-auto">
        <div>
          {/* Grams */}
          <div className="text-[11px] font-sans font-bold text-[#54221A]/70 leading-none mb-1">
            {defaultPack.size.match(/\d+(?:g|kg)/i)?.[0] || defaultPack.size.split(' ')[0]}
          </div>
          {/* Price with Clear Numeric Font */}
          <div className="font-sans font-extrabold text-base sm:text-lg text-[#4B0808] tracking-tight">
            ₹{defaultPack.price}
          </div>
        </div>

        {/* +1 Icon Button */}
        <button
          onClick={handleQuickAdd}
          aria-label={`Add 1 ${product.name} to cart`}
          className={`h-8 w-8 sm:h-9 sm:w-9 rounded-lg flex items-center justify-center font-bold text-xs sm:text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#D9A441] ${
            justAdded
              ? 'bg-[#25D366] text-white shadow-xs'
              : 'bg-[#4B0808] text-[#F2C45E] hover:bg-[#641010] shadow-xs active:scale-95'
          }`}
        >
          {justAdded ? (
            <Check className="w-4 h-4 stroke-[2.5]" />
          ) : (
            <span className="flex items-center space-x-0.5">
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              <span className="text-[11px] font-sans font-bold">1</span>
            </span>
          )}
        </button>
      </div>
    </div>
  );
};
