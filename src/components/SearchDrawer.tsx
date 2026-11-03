import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ShoppingBag } from 'lucide-react';
import { products } from '../data/products';
import { Product } from '../types';
import { brandConfig } from '../config/brand';

interface SearchDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchDrawer: React.FC<SearchDrawerProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setSearchTerm('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.categoryLabel.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.shortDescription.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#FFFCF4]">
      {/* Search Header Bar */}
      <div className="p-3 sm:p-4 bg-[#350505] text-[#FFF7E8] flex items-center space-x-3 border-b border-[#D9A441]/40 shadow-md">
        <Search className="w-5 h-5 text-[#F2C45E] shrink-0" />
        <input
          ref={inputRef}
          type="search"
          placeholder="Search sweets, savouries, gift boxes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 bg-transparent text-[#FFFCF4] placeholder-[#FFF7E8]/60 text-sm sm:text-base outline-none border-none focus:ring-0"
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="p-1 text-[#F2C45E]/70 hover:text-[#F2C45E]"
            aria-label="Clear search input"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          onClick={onClose}
          className="px-2.5 py-1 text-xs sm:text-sm font-medium bg-[#4B0808] hover:bg-[#641010] text-[#F2C45E] rounded-lg border border-[#D9A441]/40 transition-colors"
        >
          Close
        </button>
      </div>

      {/* Results View */}
      <div className="flex-1 overflow-y-auto p-4 max-w-2xl mx-auto w-full">
        {searchTerm.trim() === '' ? (
          <div className="py-12 text-center text-[#54221A]/70 space-y-2">
            <Search className="w-8 h-8 mx-auto text-[#D9A441]/60" />
            <p className="text-sm font-medium">Type a sweet or karam name to search</p>
            <p className="text-xs text-[#54221A]/50">Try "7 Cup Cake", "Mysore Pak", "Murukku", or "Laddu"</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#FFF7E8] border border-[#D9A441]/40 flex items-center justify-center mx-auto text-[#4B0808]">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#350505]">
              No traditional items found
            </h3>
            <p className="text-xs text-[#54221A]/75 max-w-xs mx-auto">
              We couldn't find anything matching "{searchTerm}". Please check the spelling or view all our handcrafted sweets.
            </p>
            <button
              onClick={() => setSearchTerm('')}
              className="mt-2 text-xs font-semibold text-[#4B0808] underline underline-offset-4"
            >
              Clear search and view all
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#D9A441]">
              Found {filtered.length} {filtered.length === 1 ? 'item' : 'items'}:
            </div>

            <div className="divide-y divide-[#D9A441]/20 border border-[#D9A441]/30 rounded-xl overflow-hidden bg-white">
              {filtered.map((item) => {
                const isItemOutOfStock = Boolean(
                  brandConfig.ordersClosedTemporarily ||
                  item.isOutOfStock ||
                  item.availability === 'Out of Stock'
                );

                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      onSelectProduct(item);
                      onClose();
                    }}
                    className="p-3 flex items-center space-x-3.5 hover:bg-[#FFF7E8] cursor-pointer transition-colors"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-lg object-cover border border-[#D9A441]/30 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif font-bold text-sm text-[#350505] truncate">
                          {item.name}
                        </h4>
                        <div className="flex items-center space-x-1.5 shrink-0 ml-2 font-sans">
                          {item.packSizes[0].originalPrice && (
                            <span className="text-gray-400 line-through text-xs font-normal">
                              Rs. {item.packSizes[0].originalPrice}
                            </span>
                          )}
                          <span className="font-bold text-sm text-[#4B0808]">
                            Rs. {item.packSizes[0].price}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-[#54221A]/70 line-clamp-1">
                        {item.shortDescription}
                      </p>
                      <span
                        className={`inline-block mt-0.5 text-[10px] font-medium ${
                          isItemOutOfStock ? 'text-[#8C2E0B] font-bold' : 'text-[#25D366]'
                        }`}
                      >
                        ● {isItemOutOfStock ? 'Out of Stock (Orders Closed)' : item.availability}
                      </span>
                    </div>
                    {isItemOutOfStock ? (
                      <span className="text-[10px] font-bold text-[#8C2E0B] bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full shrink-0">
                        Out of Stock
                      </span>
                    ) : (
                      <ShoppingBag className="w-4 h-4 text-[#4B0808]/60 shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
