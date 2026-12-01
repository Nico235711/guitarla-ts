import { useState, useEffect } from "react";

const MAX_ITEMS = 5
const MIN_ITEMS = 1

function getCartStorage() {
  return JSON.parse(localStorage.getItem("cart-guitar")) || []
}

export function useCart() {
  const [cart, setCart] = useState(getCartStorage);
  useEffect(() => {
    localStorage.setItem("cart-guitar", JSON.stringify(cart))
  }, [cart]);
  const handleAddToCart = (item) => {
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
  const handleRemoveFromCart = (id) => {
    setCart(prevCart => prevCart.filter(guitar => guitar.id !== id))
  }
  const handleIncreaseQuantity = (id) => {
    setCart(prevCart => {
      const updatedCart = prevCart.map(guitar => 
        guitar.id === id && guitar.quantity < MAX_ITEMS
        ? {...guitar, quantity: guitar.quantity + 1}
        : guitar
      )
      return updatedCart
    });
  };
  const handleDecreaseQuantity = (id) => {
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