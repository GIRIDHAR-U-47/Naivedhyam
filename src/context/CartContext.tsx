import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product } from '../types';
import { brandConfig } from '../config/brand';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, packSize: string, price: number, quantity?: number) => void;
  updateQuantity: (itemId: string, newQuantity: number) => void;
  removeFromCart: (itemId: string) => void;
  changePackSize: (oldItemId: string, product: Product, newPackSize: string, newPrice: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  lastAddedItem: string | null;
}

const CART_STORAGE_KEY = 'naivedhyam_cart_items_v1';

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.warn('Could not read cart from localStorage', e);
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.warn('Could not persist cart to localStorage', e);
    }
  }, [cart]);

  const addToCart = (product: Product, packSize: string, price: number, quantity = 1) => {
    if (brandConfig.ordersClosedTemporarily || product.isOutOfStock || product.availability === 'Out of Stock') {
      return;
    }

    const itemId = `${product.id}-${packSize}`;

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === itemId);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        const newItem: CartItem = {
          id: itemId,
          productId: product.id,
          productName: product.name,
          productImage: product.image,
          selectedPackSize: packSize,
          unitPrice: price,
          quantity: quantity,
        };
        return [...prevCart, newItem];
      }
    });

    setLastAddedItem(`${product.name} (${packSize})`);
    setTimeout(() => setLastAddedItem(null), 3000);
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === itemId ? { ...item, quantity: newQuantity } : item))
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
  };

  const changePackSize = (
    oldItemId: string,
    product: Product,
    newPackSize: string,
    newPrice: number
  ) => {
    const newItemId = `${product.id}-${newPackSize}`;
    setCart((prevCart) => {
      const existingOld = prevCart.find((item) => item.id === oldItemId);
      if (!existingOld) return prevCart;

      const qty = existingOld.quantity;
      const filtered = prevCart.filter((item) => item.id !== oldItemId);

      // Check if target pack size already exists
      const targetIndex = filtered.findIndex((item) => item.id === newItemId);
      if (targetIndex > -1) {
        filtered[targetIndex].quantity += qty;
        return filtered;
      } else {
        return [
          ...filtered,
          {
            id: newItemId,
            productId: product.id,
            productName: product.name,
            productImage: product.image,
            selectedPackSize: newPackSize,
            unitPrice: newPrice,
            quantity: qty,
          },
        ];
      }
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        changePackSize,
        clearCart,
        totalItems,
        subtotal,
        isCartOpen,
        setIsCartOpen,
        lastAddedItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
