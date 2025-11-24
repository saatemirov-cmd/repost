import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]); // товары
  const [isOpen, setIsOpen] = useState(false); // модалка

  // открыть / закрыть модалку
  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  // Добавление товара
  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  // Удалить 1 товар
  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.uid !== id));
  };

  // Очистить всё
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        openCart,
        closeCart,
        addToCart,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}