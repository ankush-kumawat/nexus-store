import React, { useState, useEffect, useContext } from "react";
import { useParams, NavLink } from "react-router"; 
import axios from "axios";
import { AuthContext } from "../context/AuthContext.jsx";

function ProductDetails() {
  const { id } = useParams(); 
  const { cart, addToCart } = useContext(AuthContext);
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`https://dummyjson.com/products/${id}`);
        setProduct(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch asset telemetry specifications.");
        setLoading(false);
      }
    };
    fetchProductDetails();
  }, [id]);

  if (loading) return <div className="text-center font-mono text-xs text-gray-500 py-32 animate-pulse">LOADING COMPONENT SPECIFICATIONS...</div>;
  if (error) return <div className="text-center font-mono text-xs text-red-400 py-32">// ERROR: {error}</div>;

  const isInCart = cart && cart.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.title,
      price: product.price,
      img: product.thumbnail
    });
  };

  return (
    <div className="min-h-screen bg-[#0c0e17] text-[#f3f4f6] font-sans py-20 px-4 sm:px-8 lg:px-24">
      <div className="max-w-5xl mx-auto space-y-8">
        
        <NavLink to="/shop" className="text-xs font-mono text-gray-500 hover:text-[#ccff00] transition">
          ➔ BACK
        </NavLink>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center border border-white/5 bg-[#0f121d]/40 p-8 sm:p-12 rounded-3xl backdrop-blur-md">
          
          <div className="md:col-span-5 bg-[#0c0e17]/60 border border-white-[0.02] p-6 rounded-2xl flex items-center justify-center aspect-square">
            <img src={product.thumbnail} alt={product.title} className="max-h-64 object-contain rounded-xl" />
          </div>

          <div className="md:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#ccff00] bg-[#ccff00]/5 border border-[#ccff00]/10 px-2.5 py-1 rounded">
                {product.category.replace("-", "_")}
              </span>
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase">{product.title}</h1>
              <p className="text-gray-400 text-sm leading-relaxed">{product.description}</p>
            </div>

            <div className="border-t border-b border-white/5 py-4 flex justify-between items-center font-mono">
              <div>
                <span className="text-[10px] text-gray-500 block">ASSET_VAL</span>
                <span className="text-2xl font-black text-[#ccff00]">${product.price.toFixed(2)}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-gray-500 block">RATING_INDEX</span>
                <span className="text-sm font-bold text-white">⭐ {product.rating}</span>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className={`w-full py-4 rounded-xl font-mono text-xs uppercase tracking-widest transition duration-300 active:scale-[0.98] border ${
                isInCart
                  ? "border-[#ccff00]/30 bg-[#ccff00]/10 text-[#ccff00] hover:bg-[#ccff00] hover:text-black"
                  : "bg-[#ccff00] text-[#0c0e17] font-bold border-transparent hover:bg-white hover:text-black"
              }`}
            >
              {isInCart ? "added" : "Add"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;