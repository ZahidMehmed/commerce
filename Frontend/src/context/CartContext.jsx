
import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  function addToCart(product ,  quantity = 1) {
    const existingProduct = cartItems.find((item) => item.id === product.id);

    if (existingProduct) {
      const updatedCart = cartItems.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item,
      );

      setCartItems(updatedCart);
    } else {
      setCartItems([...cartItems, { ...product, quantity: quantity }]);
    }
  }


  function removeFromCart(productId) {
  const updatedCart = cartItems.filter(
    (item) => item.id !== productId
  );

  setCartItems(updatedCart);
}



function increaseQuantity(productId) {
  const updatedCart = cartItems.map((item) =>
    item.id === productId
      ? { ...item, quantity: item.quantity + 1 }
      : item
  );

  setCartItems(updatedCart);
}


function decreaseQuantity(productId) {
  const updatedCart = cartItems.map((item) =>
    item.id === productId
      ? {
          ...item,
          quantity: item.quantity > 1 ? item.quantity - 1 : 1,
        }
      : item
  );

  setCartItems(updatedCart);
}

const subtotal = cartItems.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);
const totalItems = cartItems.reduce(
  (total, item) => total + item.quantity,
  0
);

  return (
    <CartContext.Provider value={{ cartItems, setCartItems , addToCart, removeFromCart, increaseQuantity, decreaseQuantity , subtotal , totalItems}}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
