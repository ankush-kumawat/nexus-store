import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";

const AddToCartBtn = ({ product }) => {
  const { cart, setCart } = useContext(AuthContext);
  const handleAddToCart = () => {
    const isExist = cart.find((item) => item.id === product.id);
    if (isExist) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  return (
    <button
      onClick={handleAddToCart}
      className="w-full py-3 bg-white/5 hover:bg-[#ccff00] text-white hover:text-black border border-white/5 hover:border-transparent rounded-xl font-mono text-[10px] uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 active:scale-[0.98]"
    >
      <i className="fa-solid fa-cart-plus"></i>
      <span>Add</span>
    </button>
  );
};

export default AddToCartBtn;