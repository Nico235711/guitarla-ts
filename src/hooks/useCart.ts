import { useState, useEffect } from "react";
import type { CartItem, GuitarItem } from "../types";

const MAX_ITEMS = 5
const MIN_ITEMS = 1

function getCartStorage(): CartItem[] {
  const cartLS = localStorage.getItem("cart-guitar")
  return cartLS ? JSON.parse(cartLS) : []
}

export function useCart() {
  const [cart, setCart] = useState(getCartStorage);
  useEffect(() => {
    localStorage.setItem("cart-guitar", JSON.stringify(cart))
  }, [cart]);
  const handleAddToCart = (item: GuitarItem) => {
    if (cart.some((guitar) => guitar.id === item.id)) {
      const updatedCart = cart.map((guitar) =>
        guitar.id === item.id && guitar.quantity < MAX_ITEMS
          ? { ...guitar, quantity: guitar.quantity + 1 }
          : guitar,
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };
  const handleRemoveFromCart = (id: CartItem["id"]) => {
    setCart(prevCart => prevCart.filter(guitar => guitar.id !== id))
  }
  const handleIncreaseQuantity = (id: CartItem["id"]) => {
    setCart(prevCart => {
      const updatedCart = prevCart.map(guitar => 
        guitar.id === id && guitar.quantity < MAX_ITEMS
        ? {...guitar, quantity: guitar.quantity + 1}
        : guitar
      )
      return updatedCart
    });
  };
  const handleDecreaseQuantity = (id: CartItem["id"]) => {
    setCart(prevCart => {
      const updatedCart = prevCart.map(guitar => 
        guitar.id === id && guitar.quantity > MIN_ITEMS
        ? {...guitar, quantity: guitar.quantity - 1}
        : guitar
      )
      return updatedCart
    });
  };
  const handleCleanCart = () => setCart([])
  return {
    cart,
    handleAddToCart,
    handleRemoveFromCart,
    handleIncreaseQuantity,
    handleDecreaseQuantity,
    handleCleanCart,
  }
}