import React from 'react';
import { CategoryId } from '../types';
import { categories } from '../data/products';

interface CategoryScrollProps {
  selectedCategory: CategoryId;
  onSelectCategory: (categoryId: CategoryId) => void;
}

export const CategoryScroll: React.FC<CategoryScrollProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <section id="categories" className="py-3 sm:py-4 bg-[#FFFDF9] border-b border-[#D9A441]/25">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Horizontal scrollable container */}
        <div className="flex items-start justify-between sm:justify-center space-x-3 sm:space-x-8 overflow-x-auto no-scrollbar py-1 px-1 -mx-2 sm:mx-0 snap-x">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className="flex flex-col items-center shrink-0 group focus:outline-none snap-start transition-transform active:scale-95 w-[68px] sm:w-[84px]"
                aria-label={`Category: ${cat.shortLabel}`}
              >
                {/* Circular image wrapper with antique gold ornamental rim */}
                <div
                  className={`w-14 h-14 sm:w-18 sm:h-18 rounded-full p-[2.5px] transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-tr from-[#D9A441] via-[#F2C45E] to-[#B87E1C] shadow-md scale-105'
                      : 'bg-gradient-to-tr from-[#D9A441]/60 via-[#F2C45E]/80 to-[#D9A441]/60 group-hover:scale-102'
                  }`}
                >
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#350505] border border-[#D9A441]/40 flex items-center justify-center">
                    <img
                      src={cat.image}
                      alt={cat.shortLabel}
                      className={`w-full h-full object-cover transition-transform duration-300 ${
                        isActive ? 'scale-110' : 'group-hover:scale-105'
                      }`}
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* 2-line Category Label matching reference image */}
                <span
                  className={`mt-1.5 text-[11px] sm:text-xs font-semibold transition-colors text-center leading-tight whitespace-pre-line ${
                    isActive
                      ? 'text-[#4B0808] font-bold'
                      : 'text-[#54221A] group-hover:text-[#4B0808]'
                  }`}
                >
                  {cat.name}
                </span>

                {/* Active indicator dot */}
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4B0808] mt-1 animate-fadeIn"></span>
                )}
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
