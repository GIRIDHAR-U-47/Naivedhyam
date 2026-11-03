import React from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, Ban } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { brandConfig } from '../config/brand';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  onProceedToCheckout,
}) => {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    changePackSize,
    clearCart,
    subtotal,
    totalItems,
  } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-out Drawer */}
      <div className="relative w-full max-w-md bg-[#FFFCF4] text-[#54221A] h-full shadow-2xl flex flex-col z-10 animate-slideDown sm:animate-slideUp border-l border-[#D9A441]/40">
        
        {/* Header */}
        <div className="p-4 bg-[#350505] text-[#FFF7E8] flex items-center justify-between border-b border-[#D9A441]/40">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-[#F2C45E]" />
            <h2 className="font-serif font-bold text-lg text-[#F2C45E]">
              Your Sweets Cart ({totalItems})
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close cart drawer"
            className="p-1 rounded-full text-[#F2C45E] hover:bg-[#4B0808] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-[#FFF7E8] border border-[#D9A441]/40 flex items-center justify-center text-[#4B0808] mb-4">
              <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
            </div>
            <h3 className="font-serif font-bold text-xl text-[#350505] mb-2">
              Your cart is empty
            </h3>
            <p className="text-xs sm:text-sm text-[#54221A]/75 max-w-xs mb-6">
              Looks like you haven't added any traditional sweets or savoury karam yet.
            </p>
            <button
              onClick={onClose}
              className="bg-gradient-to-r from-[#4B0808] to-[#350505] text-[#F2C45E] px-6 py-2.5 rounded-xl font-medium text-sm shadow-md hover:shadow-lg transition-all border border-[#D9A441]/40"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Items list */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <div className="flex justify-between items-center text-xs text-[#54221A]/70 pb-1">
                <span>Items in your order:</span>
                <button
                  onClick={clearCart}
                  className="text-red-700 hover:text-red-900 font-medium"
                >
                  Clear all
                </button>
              </div>

              {cart.map((item) => {
                const productData = products.find((p) => p.id === item.productId);

                return (
                  <div
                    key={item.id}
                    className="p-3 bg-white rounded-xl border border-[#D9A441]/30 shadow-xs flex space-x-3 items-start"
                  >
                    {/* Item Image */}
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="w-16 h-16 rounded-lg object-cover border border-[#D9A441]/20 shrink-0"
                    />

                    {/* Item Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <h4 className="font-serif font-bold text-sm text-[#350505] truncate pr-1">
                          {item.productName}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.productName}`}
                          className="text-[#54221A]/50 hover:text-red-700 p-0.5 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Pack Size Selector / Display */}
                      <div className="mt-1">
                        {productData && productData.packSizes.length > 1 ? (
                          <select
                            value={item.selectedPackSize}
                            onChange={(e) => {
                              const newSize = e.target.value;
                              const packObj = productData.packSizes.find((p) => p.size === newSize);
                              if (packObj) {
                                changePackSize(item.id, productData, newSize, packObj.price);
                              }
                            }}
                            className="text-xs bg-[#FFF7E8] text-[#4B0808] font-medium border border-[#D9A441]/40 rounded-md px-1.5 py-0.5 outline-none"
                          >
                            {productData.packSizes.map((p) => (
                              <option key={p.size} value={p.size}>
                                {p.size} (₹{p.price})
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="text-xs text-[#54221A]/70 bg-[#FFF7E8] px-1.5 py-0.5 rounded border border-[#D9A441]/20">
                            {item.selectedPackSize}
                          </span>
                        )}
                      </div>

                      {/* Quantity & Line Total */}
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="flex items-center space-x-2 bg-[#FFF7E8] border border-[#D9A441]/30 rounded-lg p-0.5">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="w-6 h-6 rounded bg-white flex items-center justify-center text-[#4B0808] hover:bg-[#FFFDF9]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-bold text-[#350505]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="w-6 h-6 rounded bg-white flex items-center justify-center text-[#4B0808] hover:bg-[#FFFDF9]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right">
                          <div className="text-[10px] text-[#54221A]/60 font-sans">
                            ₹{item.unitPrice} each
                          </div>
                          <div className="font-sans font-bold text-sm text-[#4B0808]">
                            ₹{item.unitPrice * item.quantity}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Cart Footer */}
            <div className="p-4 bg-[#FFF7E8] border-t border-[#D9A441]/40 space-y-3">
              {brandConfig.ordersClosedTemporarily && (
                <div className="p-2.5 rounded-xl bg-[#FFF3E0] border border-[#E8851B]/40 text-xs text-[#8C2E0B] font-medium text-center">
                  Orders are closed temporarily. We are currently not accepting new orders.
                </div>
              )}

              <div className="space-y-1.5 text-xs text-[#54221A]">
                <div className="flex justify-between">
                  <span>Cart Subtotal</span>
                  <span className="font-sans font-bold text-sm">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-[#54221A]/70 text-[11px]">
                  <span>Delivery Charge</span>
                  <span className="text-[#4B0808] font-medium">To be confirmed (Delivery: Koustubham, Thiruvidaimaruthur Only)</span>
                </div>
                <div className="flex justify-between pt-1.5 border-t border-[#D9A441]/30 text-sm font-bold text-[#350505]">
                  <span>Estimated Total</span>
                  <span className="font-sans font-extrabold text-lg text-[#4B0808]">₹{subtotal}</span>
                </div>
              </div>

              {brandConfig.ordersClosedTemporarily ? (
                <button
                  type="button"
                  disabled
                  className="w-full bg-stone-200 text-stone-600 border border-stone-300 py-3.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center space-x-2 cursor-not-allowed shadow-none"
                >
                  <Ban className="w-4 h-4 text-stone-500" />
                  <span>Orders Closed Temporarily</span>
                </button>
              ) : (
                <button
                  onClick={onProceedToCheckout}
                  className="w-full bg-gradient-to-r from-[#4B0808] to-[#350505] hover:from-[#641010] hover:to-[#4B0808] text-[#F2C45E] py-3.5 px-4 rounded-xl font-medium text-sm flex items-center justify-center space-x-2 shadow-maroon-sm hover:shadow-maroon-md transition-all border border-[#D9A441]/50 focus:outline-none focus:ring-2 focus:ring-[#D9A441]"
                >
                  <span>Proceed to WhatsApp Checkout</span>
                  <ArrowRight className="w-4 h-4 text-[#F2C45E]" />
                </button>
              )}

              <p className="text-[10px] text-[#54221A]/70 text-center leading-tight">
                {brandConfig.ordersClosedTemporarily
                  ? 'Orders are temporarily paused. You can contact us on WhatsApp for future bookings.'
                  : 'No payment charged now. Order details will be sent directly to Naivedhyam on WhatsApp.'}
              </p>
            </div>
          </>
        )}

      </div>
    </div>
  );
};
