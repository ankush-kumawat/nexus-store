import React, { useContext } from "react";
import { NavLink } from "react-router";
import { AuthContext } from "../context/AuthContext.jsx";

function Cart() {
  const { cart, setCart } = useContext(AuthContext);

  const updateQuantity = (id, type) => {
    setCart(
      cart.map((item) => {
        if (item.id === id) {
          const newQty = type === "inc" ? item.quantity + 1 : item.quantity - 1;
          return { ...item, quantity: newQty < 1 ? 1 : newQty };
        }
        return item;
      })
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

 
  const subtotal = cart.reduce((acc, item) => {

    const rawPrice = typeof item.price === "string" 
      ? parseFloat(item.price.replace(/[^0-9.]/g, "")) 
      : parseFloat(item.price);
    return acc + (rawPrice || 0) * item.quantity;
  }, 0);

  return (
    <div className="min-h-screen bg-[#0c0e17] text-[#f3f4f6] font-sans py-20 px-4 sm:px-8 lg:px-24 relative overflow-hidden selection:bg-[#ccff00] selection:text-black">
      <div className="absolute top-0 right-0 w-[40vw] h-[40vh] bg-[#38bdf8]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto">
        <div className="border-b border-white/5 pb-6 mb-10">
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#ccff00]">// SECURE MANIFEST</span>
          <h1 className="text-3xl font-black uppercase tracking-tight text-white mt-1">Your Shopping Cart</h1>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-20 border border-white/5 bg-[#0f121d]/20 rounded-3xl space-y-6">
            <div className="h-16 w-16 rounded-full border border-white/10 flex items-center justify-center mx-auto text-gray-500">
              <i className="fa-solid fa-bag-shopping text-2xl"></i>
            </div>
            <div className="space-y-1">
              <h3 className="text-white font-bold tracking-wide text-lg">Cart Empty</h3>
              <p className="text-gray-500 font-mono text-xs">// No active products loaded in current session.</p>
            </div>
            <NavLink
              to="/shop"
              className="inline-flex items-center gap-2 bg-[#ccff00] text-[#0c0e17] font-bold text-xs font-mono uppercase tracking-widest px-6 py-3.5 rounded-xl hover:bg-white transition"
            >
              Back to Stream
            </NavLink>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => {
                const itemPrice = typeof item.price === "string"
                  ? parseFloat(item.price.replace(/[^0-9.]/g, "")) || 0
                  : parseFloat(item.price) || 0;
                
                return (
                  <div key={item.id} className="border border-white/5 bg-[#0f121d]/30 backdrop-blur-md p-4 sm:p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-6 group hover:border-white/10 transition-all">
                    <div className="flex items-center gap-5 w-full sm:w-auto">
                      <div className="h-20 w-20 bg-white p-3 rounded-xl shrink-0 flex items-center justify-center">
                        <img src={item.img} alt={item.name} className="max-h-full object-contain" />
                      </div>
                      <div className="space-y-1 max-w-[200px] sm:max-w-xs">
                        <h4 className="text-white font-bold text-sm tracking-wide truncate">{item.name}</h4>
                        <div className="font-mono text-[11px] text-[#ccff00]">
                          ${itemPrice.toFixed(2)} each
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between w-full sm:w-auto gap-8 border-t sm:border-t-0 border-white/5 pt-4 sm:pt-0">
                      <div className="flex items-center border border-white/10 bg-[#0c0e17] rounded-xl overflow-hidden font-mono text-xs">
                        <button onClick={() => updateQuantity(item.id, "dec")} className="px-3 py-2 text-gray-400 hover:text-white transition hover:bg-white/5">-</button>
                        <span className="px-4 py-2 text-white font-bold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, "inc")} className="px-3 py-2 text-gray-400 hover:text-white transition hover:bg-white/5">+</button>
                      </div>

                      <div className="text-right">
                        <div className="text-white font-mono font-black text-sm">${(itemPrice * item.quantity).toFixed(2)}</div>
                        <button 
                          onClick={() => removeItem(item.id)} 
                          className="text-[10px] font-mono uppercase text-red-400/60 hover:text-red-400 mt-1 transition tracking-wider"
                        >
                           Clear 
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-4 border border-white/5 bg-[#0f121d]/50 backdrop-blur-xl p-6 sm:p-8 rounded-3xl space-y-6">
              <h3 className="font-mono text-xs tracking-widest text-gray-400 uppercase">// SUMMARY_CHECKOUT</h3>
              <div className="space-y-3 font-mono text-xs border-b border-white/5 pb-4 text-gray-400">
                <div className="flex justify-between">
                  <span>SUBTOTAL:</span>
                  <span className="text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>SHIPPING BUFFER:</span>
                  <span className="text-[#ccff00]">FREE SHIPPING</span>
                </div>
              </div>

              <div className="flex justify-between items-end font-sans">
                <span className="font-mono text-xs tracking-wider text-gray-500">TOTAL COST:</span>
                <span className="text-2xl font-black text-[#ccff00] drop-shadow-[0_0_10px_rgba(204,255,0,0.1)]">${subtotal.toFixed(2)}</span>
              </div>

              <button className="w-full py-4 bg-[#ccff00] text-[#0c0e17] font-bold font-mono text-xs uppercase tracking-[0.2em] rounded-xl hover:bg-white hover:text-black transition duration-300 shadow-xl shadow-[#ccff00]/5 active:scale-[0.98]">
                Execute Checkout   <i className="fa-solid fa-arrow-right text-xs"></i>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;