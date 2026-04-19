import { createContext, useContext, useState, ReactNode, useMemo } from "react";

export type CartProduct = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
};

type CartItem = CartProduct & { qty: number };

type CartCtx = {
  cart: CartItem[];
  wishlist: number[];
  addToCart: (p: CartProduct) => void;
  removeFromCart: (id: number) => void;
  updateQty: (id: number, qty: number) => void;
  clearCart: () => void;
  toggleWish: (id: number) => void;
  cartCount: number;
  wishCount: number;
  subtotal: number;
};

const Ctx = createContext<CartCtx | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);

  const addToCart = (p: CartProduct) =>
    setCart((c) => {
      const found = c.find((i) => i.id === p.id);
      if (found) return c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      return [...c, { ...p, qty: 1 }];
    });

  const removeFromCart = (id: number) => setCart((c) => c.filter((i) => i.id !== id));
  const updateQty = (id: number, qty: number) =>
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)));
  const clearCart = () => setCart([]);
  const toggleWish = (id: number) =>
    setWishlist((w) => (w.includes(id) ? w.filter((i) => i !== id) : [...w, id]));

  const value = useMemo<CartCtx>(
    () => ({
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWish,
      cartCount: cart.reduce((s, i) => s + i.qty, 0),
      wishCount: wishlist.length,
      subtotal: cart.reduce((s, i) => s + i.qty * i.price, 0),
    }),
    [cart, wishlist]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useCart = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
