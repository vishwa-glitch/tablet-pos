import { create } from 'zustand';
import { Product } from '../data/data';

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  notes: string;
}

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity: number, notes: string) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getTax: () => number;
  getTotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  
  addItem: (product, quantity, notes) => {
    set((state) => {
      const existingItem = state.items.find(item => 
        item.product.id === product.id && item.notes === notes
      );
      
      if (existingItem) {
        return {
          items: state.items.map(item =>
            item.id === existingItem.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
        };
      }
      
      return {
        items: [...state.items, {
          id: `${product.id}-${Date.now()}`,
          product,
          quantity,
          notes,
        }],
      };
    });
  },
  
  removeItem: (id) => {
    set((state) => ({
      items: state.items.filter(item => item.id !== id),
    }));
  },
  
  updateQuantity: (id, quantity) => {
    set((state) => ({
      items: state.items.map(item =>
        item.id === id ? { ...item, quantity } : item
      ),
    }));
  },
  
  clearCart: () => {
    set({ items: [] });
  },
  
  getSubtotal: () => {
    const { items } = get();
    return items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  },
  
  getTax: () => {
    const subtotal = get().getSubtotal();
    return subtotal * 0.1;
  },
  
  getTotal: () => {
    const subtotal = get().getSubtotal();
    const tax = get().getTax();
    return subtotal + tax;
  },
}));
