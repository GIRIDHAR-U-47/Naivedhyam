import React, { useState } from 'react';
import { Header } from './components/Header';
import { MobileMenu } from './components/MobileMenu';
import { CategoryScroll } from './components/CategoryScroll';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SearchDrawer } from './components/SearchDrawer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { OurStoryModal } from './components/OurStoryModal';
import { PolicyModal, PolicyType } from './components/PolicyModal';
import { BottomBar } from './components/BottomBar';
import { Footer } from './components/Footer';
import { products } from './data/products';
import { CategoryId, Product } from './types';
import { brandConfig } from './config/brand';
import { useCart } from './context/CartContext';
import { Sparkles, ArrowRight } from 'lucide-react';

export const AppContent: React.FC = () => {
  const { isCartOpen, setIsCartOpen, lastAddedItem } = useCart();

  // Navigation & Modal states
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyType | null>(null);

  // Selected Category filter
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');

  // Product detail view state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Order submission state
  const [submittedOrder, setSubmittedOrder] = useState<{
    orderRef: string;
    message: string;
  } | null>(null);

  // Filtered products list
  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter(
        (p) =>
          p.category === selectedCategory ||
          (selectedCategory === 'deals' && (p.isFeatured || p.badge?.includes('Best Seller') || p.badge?.includes('Hit') || p.badge?.includes('Festive') || p.badge?.includes('Royal'))) ||
          (selectedCategory === 'sweets' && p.category === 'sweets') ||
          ((selectedCategory === 'karam' || selectedCategory === 'snacks') && p.category === 'karam')
      );

  const handleShopScroll = () => {
    const catalogElement = document.getElementById('catalog');
    if (catalogElement) {
      catalogElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (catId: CategoryId) => {
    setSelectedCategory(catId);
    handleShopScroll();
  };

  const handleOrderSubmitted = (orderRef: string, message: string) => {
    setIsCheckoutOpen(false);
    setSubmittedOrder({ orderRef, message });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#54221A] selection:bg-[#F2C45E] selection:text-[#350505] pb-16 sm:pb-0">

      {/* Toast Notification when an item is added */}
      {lastAddedItem && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#350505] text-[#F2C45E] px-4 py-2.5 rounded-full shadow-lg border border-[#D9A441] text-xs sm:text-sm font-medium flex items-center space-x-2 animate-fadeIn pointer-events-none">
          <Sparkles className="w-4 h-4 text-[#F2C45E]" />
          <span>Added {lastAddedItem} to Cart</span>
        </div>
      )}

      {/* 1 & 2: Top Countdown Pill & Deep Maroon Nav Bar with Logo */}
      <Header
        onOpenMenu={() => setIsMenuOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenProfile={() => setIsStoryOpen(true)}
      />

      {/* Mobile Slide-out Menu */}
      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onSelectCategory={handleSelectCategory}
        onOpenStory={() => setIsStoryOpen(true)}
        onOpenContact={() => {
          const footerElem = document.querySelector('footer');
          footerElem?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Search Drawer */}
      <SearchDrawer
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(product) => setSelectedProduct(product)}
      />

      <main className="flex-1">
        {/* Main Festive Specials Hero Banner */}
        <Hero onShopClick={handleShopScroll} />

        {/* Circular Categories Row (Below Banner) */}
        <CategoryScroll
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />

        {/* 7: Product Section Header matching reference */}
        <section id="catalog" className="max-w-6xl mx-auto px-4 pt-4 pb-10">

          <div className="text-center my-4 space-y-1">
            {/* Ornate Diya Line Divider */}
            <div className="flex items-center justify-center space-x-3 text-[#4B0808]">
              <div className="h-[1.5px] w-12 sm:w-20 bg-[#D9A441]" />
              <div className="flex items-center space-x-1.5 font-serif font-bold text-lg sm:text-2xl text-[#350505]">
                <span className="text-xl">🪔</span>
                <span>Diwali Specials & Sweets</span>
                <span className="text-xl">🪔</span>
              </div>
              <div className="h-[1.5px] w-12 sm:w-20 bg-[#D9A441]" />
            </div>

            {/* Subtitle in Cursive / Serif */}
            <p className="font-serif italic text-xs sm:text-sm text-[#4B0808] font-semibold tracking-wide">
              Loved by Families
            </p>

            {/* Category Filter Pills (Quick filter) */}
            {selectedCategory !== 'all' && (
              <div className="pt-2">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className="text-xs font-semibold text-[#4B0808] hover:underline underline-offset-4"
                >
                  Viewing filter. Tap to Show All Products ({products.length})
                </button>
              </div>
            )}
          </div>

          {/* Orders Closed Temporarily Store Banner */}
          {brandConfig.ordersClosedTemporarily && (
            <div className="my-4 p-3.5 sm:p-4 rounded-2xl bg-[#FFF3E0] border border-[#E8851B]/40 max-w-2xl mx-auto text-center shadow-xs">
              <div className="inline-flex items-center space-x-2 text-[#8C2E0B] font-bold text-xs sm:text-sm">
                <span className="w-2 h-2 rounded-full bg-[#E8851B] animate-pulse"></span>
                <span>Orders Are Closed Temporarily</span>
              </div>
              <p className="text-xs sm:text-sm text-[#54221A]/85 mt-1 leading-relaxed">
                All products are currently on view mode while our kitchen prepares the next fresh batch. You can view all photos, ingredients, pack sizes, and prices!
              </p>
            </div>
          )}

          {/* 8: 2-Column Mobile Product Grid with Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 mt-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenDetail={(prod) => setSelectedProduct(prod)}
              />
            ))}
          </div>

          {/* WhatsApp Hamper Customization Banner */}
          <div className="mt-8 text-center bg-[#FFF7E8] p-4 rounded-2xl border border-[#D9A441]/40 max-w-xl mx-auto shadow-xs">
            <p className="text-xs text-[#54221A] leading-relaxed">
              Every Naivedhyam batch is freshly prepared upon order. We never use artificial essences or preservatives.
            </p>
            <div className="mt-2">
              <a
                href={`https://wa.me/${brandConfig.whatsappNumber}?text=${encodeURIComponent('Namaskaram! I would like to inquire about customized sweet boxes for a family celebration.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#4B0808] hover:underline underline-offset-4"
              >
                <span>Need custom wedding or festive hampers? Message us on WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </section>
      </main>



      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderSuccess={handleOrderSubmitted}
      />

      {/* Order Success Modal */}
      {submittedOrder && (
        <OrderSuccessModal
          isOpen={true}
          orderRef={submittedOrder.orderRef}
          orderMessage={submittedOrder.message}
          onClose={() => setSubmittedOrder(null)}
        />
      )}

      {/* Our Story Modal */}
      <OurStoryModal
        isOpen={isStoryOpen}
        onClose={() => setIsStoryOpen(false)}
      />

      {/* Policy Modals */}
      <PolicyModal
        policyType={activePolicy}
        onClose={() => setActivePolicy(null)}
      />

      {/* Footer */}
      <Footer
        onOpenPolicy={(type) => setActivePolicy(type)}
        onOpenStory={() => setIsStoryOpen(true)}
      />

      {/* Mobile Sticky Bottom Bar */}
      <BottomBar
        onSelectTab={handleSelectCategory}
        currentCategory={selectedCategory}
      />

    </div>
  );
};
