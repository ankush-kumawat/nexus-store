import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { NavLink } from "react-router"; 
import { AuthContext } from "../context/AuthContext.jsx";

function Shop() {
  const { cart, addToCart } = useContext(AuthContext);

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchShopData = async () => {
      try {
        setLoading(true);
        const productsRes = await axios.get(
          "https://dummyjson.com/products?limit=100",
        );
        const categoriesRes = await axios.get(
          "https://dummyjson.com/products/category-list",
        );

        setProducts(productsRes.data.products);
        setFilteredProducts(productsRes.data.products);
        setCategories(categoriesRes.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to synchronize with core database.");
        setLoading(false);
      }
    };
    fetchShopData();
  }, []);

  useEffect(() => {
    let result = products;

    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim() !== "") {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    setFilteredProducts(result);
  }, [selectedCategory, searchQuery, products]);

  const handleAddToCart = (product) => {
    const formattedProduct = {
      id: product.id,
      name: product.title,
      price: product.price,
      img: product.thumbnail,
    };
    addToCart(formattedProduct);
  };

  return (
    <div className="min-h-screen bg-[#0c0e17] text-[#f3f4f6] font-sans py-12 px-4 sm:px-8 lg:px-20 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#38bdf8]/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        <div className="border-b border-white/5 pb-6 mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#ccff00]">
               INVENTORY MONITOR
            </span>
            <h1 className="text-3xl font-black uppercase tracking-tight text-white mt-1">
              Core Terminal Shop
            </h1>
          </div>

          <div className="relative w-full md:w-80 border-b border-white/10 focus-within:border-[#ccff00] transition-colors py-1">
            <input
              type="text"
              placeholder="Search assets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-sm pl-7 focus:outline-none placeholder-gray-600 text-white"
            />
            <i className="fa-solid fa-magnifying-glass text-gray-600 absolute left-1 top-2 text-xs"></i>
          </div>
        </div>

        {loading ? (
          <div className="text-center font-mono text-xs text-gray-500 py-32 animate-pulse">
             COMPILING PACKETS...
          </div>
        ) : error ? (
          <div className="text-center font-mono text-xs text-red-400 py-32">
            {" "}
            CRITICAL ERROR: {error}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-3 border border-white/5 bg-[#0f121d]/40 backdrop-blur-md p-6 rounded-2xl max-h-[70vh] overflow-y-auto">
              <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500 block mb-3">
                 FILTERS
              </span>
              <div className="flex flex-col gap-1.5">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`text-left text-xs font-mono uppercase tracking-wider p-3 rounded-xl border transition ${
                    selectedCategory === "all"
                      ? "bg-[#ccff00] text-[#0c0e17] font-bold border-transparent"
                      : "border-white/5 bg-white/[0.01] hover:bg-white/[0.03] text-gray-400"
                  }`}
                >
                  <i className="fa-solid fa-layer-group mr-2 text-[10px]"></i>{" "}
                  ALL
                </button>
                {categories.map((cat, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-left text-xs font-mono uppercase tracking-wider p-3 rounded-xl border transition truncate ${
                      selectedCategory === cat
                        ? "bg-[#ccff00] text-[#0c0e17] font-bold border-transparent"
                        : "border-white/5 bg-white/[0.01] hover:bg-white/[0.03] text-gray-400"
                    }`}
                  >
                    <i className="fa-solid fa-terminal mr-2 text-[9px]"></i>{" "}
                    {cat.replace("-", "_")}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-9">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const isInCart =
                    cart && cart.some((item) => item.id === product.id);

                  return (
                    <div
                      key={product.id}
                      className="border border-white/5 bg-[#0f121d]/30 backdrop-blur-sm rounded-2xl overflow-hidden group hover:border-white/10 transition-all duration-300 flex flex-col justify-between p-4"
                    >
                    
                      <NavLink
                        to={`/product/${product.id}`}
                        className="block cursor-pointer"
                      >
                        <div className="relative aspect-square w-full bg-[#0c0e17]/50 rounded-xl flex items-center justify-center overflow-hidden border border-white/[0.02]">
                          <img
                            src={product.thumbnail}
                            alt={product.title}
                            className="max-h-44 w-full object-cover group-hover:scale-105 transition-transform duration-500 rounded-xl"
                          />
                          <div className="absolute top-3 left-3 font-mono text-[9px] bg-[#0c0e17]/80 backdrop-blur-md text-[#ccff00] border border-white/10 px-2 py-0.5 rounded flex items-center gap-1">
                            <i className="fa-solid fa-star text-[9px]"></i>{" "}
                            {product.rating || "4.2"}
                          </div>
                        </div>
                      </NavLink>

                      <div className="pt-4 space-y-4">
                        <div className="space-y-1">
                          <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500 block truncate">
                            {product.category.replace("-", "_")}
                          </span>

                          <NavLink
                            to={`/product/${product.id}`}
                            className="block hover:text-[#ccff00] transition-colors"
                          >
                            <h4 className="text-white font-bold text-sm truncate tracking-wide">
                              {product.title}
                            </h4>
                          </NavLink>
                        </div>

                        <div className="flex justify-between items-center pt-2 border-t border-white/[0.02]">
                          <span className="font-mono text-base font-black text-[#ccff00]">
                            ${product.price.toFixed(2)}
                          </span>
                        </div>

                        <button
                          onClick={() => handleAddToCart(product)}
                          className={`w-full py-3 rounded-xl font-mono text-[10px] uppercase tracking-widest transition duration-300 active:scale-[0.98] border ${
                            isInCart
                              ? "border-[#ccff00]/30 bg-[#ccff00]/10 text-[#ccff00] hover:bg-[#ccff00] hover:text-black hover:border-transparent"
                              : "bg-white/5 text-white border-white/5 hover:bg-[#ccff00] hover:text-black hover:border-transparent"
                          }`}
                        >
                          {isInCart ? (
                            <>
                              <i className="fa-solid fa-circle-check mr-1"></i>{" "}
                              added
                            </>
                          ) : (
                            <>
                              <i className="fa-solid fa-cart-plus mr-1"></i> add
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Shop;
