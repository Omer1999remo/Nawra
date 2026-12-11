import { useSyncExternalStore } from 'react';

export interface CartItem {
  product: {
    id: string;
    name: string;
    nameAr: string;
    price: number;
    image: string;
  };
  quantity: number;
}

interface CartState {
  items: CartItem[];
  open: boolean;
}

let state: CartState = { items: [], open: false };
const listeners = new Set<() => void>();

function setState(next: Partial<CartState>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

export function addToCart(product: CartItem['product']) {
  const existing = state.items.find((i) => i.product.id === product.id);
  const items = existing
    ? state.items.map((i) =>
        i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
      )
    : [...state.items, { product, quantity: 1 }];
  setState({ items });
}

export function updateQuantity(id: string, quantity: number) {
  const items =
    quantity <= 0
      ? state.items.filter((i) => i.product.id !== id)
      : state.items.map((i) => (i.product.id === id ? { ...i, quantity } : i));
  setState({ items });
}

export function removeFromCart(id: string) {
  setState({ items: state.items.filter((i) => i.product.id !== id) });
}

export function setCartOpen(open: boolean) {
  setState({ open });
}

export function clearCart() {
  setState({ items: [] });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useCart(): CartState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => state
  );
}

export function cartCount(items: CartItem[]) {
  return items.reduce((sum, i) => sum + i.quantity, 0);
}

export function cartTotal(items: CartItem[]) {
  return items.reduce((sum, i) => sum + i.quantity * i.product.price, 0);
}
