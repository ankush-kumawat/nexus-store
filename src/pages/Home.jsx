import React, { useContext, useState, useEffect } from "react";
import { NavLink } from "react-router";
import { AuthContext } from "../context/AuthContext.jsx";
import axios from "axios";

function Home() {
  const { user, cart, addToCart } = useContext(AuthContext);
  const [activeFilter, setActiveFilter] = useState("rated");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [products, setProducts] = useState({ rated: [], arrivals: [] });
  const [categoryProducts, setCategoryProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const displayName =
    user?.name || user?.username || user?.email?.split("@")[0] || "Operator";
  const cartCount = cart?.length || 0;

  const cartValue = cart
    .reduce((acc, item) => {
      const rawPrice =
        typeof item.price === "string"
          ? parseFloat(item.price.replace(/[^0-9.]/g, ""))
          : parseFloat(item.price);
      return acc + (rawPrice || 0) * item.quantity;
    }, 0)
    .toFixed(2);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          "https://dummyjson.com/products?limit=6"
        );

        const allProducts = response.data.products.map((p) => ({
          id: p.id,
          name: p.title,
          img: p.thumbnail,
          price: p.price,
          rating: p.rating || "4.5",
          category: p.category,
        }));

        setProducts({
          rated: allProducts.slice(0, 3),
          arrivals: allProducts.slice(3, 6),
        });

        setLoading(false);
      } catch (error) {
        console.error("API Fetch Error: ", error);
        setApiError("Failed to fetch live database streams.");
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  const handleCategoryClick = async (categorySlug) => {
    setSelectedCategory(categorySlug);
    if (categorySlug === "all") return;

    try {
      setCategoryLoading(true);
      const res = await axios.get(
        `https://dummyjson.com/products/category/${categorySlug}`
      );
      const formatted = res.data.products.map((p) => ({
        id: p.id,
        name: p.title,
        img: p.thumbnail,
        price: p.price,
        rating: p.rating || "4.5",
        category: p.category,
      }));
      setCategoryProducts(formatted);
      setCategoryLoading(false);
    } catch (err) {
      console.error("Category Fetch Error:", err);
      setCategoryLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    const formattedProduct = {
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
    };
    addToCart(formattedProduct);
  };

  const categories = [
    { name: "Electronics", iconClass: "fa-laptop", slug: "laptops" },
    { name: "Smartphones", iconClass: "fa-mobile-screen-button", slug: "smartphones" },
    { name: "Fragrances", iconClass: "fa-spray-can", slug: "fragrances" },
    { name: "Skincare", iconClass: "fa-pump-soap", slug: "skin-care" },
    { name: "Groceries", iconClass: "fa-basket-shopping", slug: "groceries" },
    { name: "Home Decor", iconClass: "fa-house", slug: "home-decoration" },
  ];

  const displayedProducts =
    selectedCategory === "all"
      ? products[activeFilter] || []
      : categoryProducts;

  return (
    <div className="min-h-screen bg-[#0c0e17] text-[#f3f4f6] font-sans pb-20 px-4 sm:px-8 lg:px-24 relative overflow-hidden selection:bg-[#ccff00] selection:text-black">
      <div className="absolute top-0 right-0 w-[60vw] h-[60vh] bg-gradient-to-bl from-[#38bdf8]/5 via-transparent to-transparent pointer-events-none blur-3xl"></div>
      <div className="max-w-7xl mx-auto my-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-8 border border-white/5 bg-gradient-to-br from-[#0f121d]/80 to-[#0c0e17]/40 backdrop-blur-xl p-8 sm:p-12 rounded-3xl flex flex-col justify-between group hover:border-white/10 transition-all duration-300">
          <div className="space-y-4">
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#ccff00] bg-[#ccff00]/5 border border-[#ccff00]/10 px-3 py-1 rounded-md inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ccff00] animate-ping"></span>
              LIVE DATASTREAM ACTIVE
            </span>
            <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter text-white leading-none">
              Welcome back, <br />
              <span className="text-[#ccff00]">{displayName}</span>
            </h1>
          </div>
          <div className="flex flex-wrap gap-4 pt-8">
            <NavLink
              to="/shop"
              className="bg-[#ccff00] text-[#0c0e17] font-bold text-xs font-mono uppercase tracking-[0.2em] px-8 py-4 rounded-xl hover:bg-white transition-all"
            >
              Shop Now
              <i className="fa-solid fa-arrow-right text-xs ml-3"></i>
            </NavLink>
          </div>
        </div>

        <div className="lg:col-span-4 grid grid-cols-2 gap-4">
          {[
            {
              title: "BAG_COUNT",
              val: cartCount,
              icon: "fa-bag-shopping",
              text: "text-amber-400",
            },
            {
              title: "VAL_ESTIMATE",
              val: `$${cartValue}`,
              icon: "fa-terminal",
              text: "text-cyan-400",
            },
            {
              title: "SYS_STATUS",
              val: loading ? "FETCHING" : "ONLINE",
              icon: "fa-database",
              text: "text-[#ccff00]",
            },
            {
              title: "TOP_METRIC",
              val: "Top 6 Active",
              icon: "fa-star",
              text: "text-purple-400",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="border border-white/5 bg-[#0f121d]/40 p-5 rounded-2xl flex flex-col justify-between hover:border-white/10 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] tracking-widest text-gray-500">
                  {stat.title}
                </span>
                <i className={`fa-solid ${stat.icon} text-xs ${stat.text}`}></i>
              </div>
              <div className="text-xl font-black text-white mt-4">
                {stat.val}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto mb-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500">
            // DEPLOYMENT CLUSTERS BY CATALOG
          </h2>
          {selectedCategory !== "all" && (
            <button
              onClick={() => handleCategoryClick("all")}
              className="font-mono text-xs text-[#ccff00] hover:underline"
            >
               RESET TO ALL 
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => {
            const isSelected = selectedCategory === cat.slug;
            return (
              <div
                key={i}
                onClick={() => handleCategoryClick(cat.slug)}
                className={`border p-6 rounded-2xl transition-all duration-300 cursor-pointer group ${
                  isSelected
                    ? "border-[#ccff00] bg-[#ccff00]/10"
                    : "border-white/5 bg-[#0f121d]/30 hover:border-white/10"
                }`}
              >
                <div
                  className={`h-10 w-10 rounded-xl flex items-center justify-center mb-4 transition-all ${
                    isSelected
                      ? "bg-[#ccff00] text-black"
                      : "bg-white/5 text-gray-400 group-hover:bg-[#ccff00]/10 group-hover:text-[#ccff00]"
                  }`}
                >
                  <i className={`fa-solid ${cat.iconClass} text-base`}></i>
                </div>
                <div className="font-bold text-sm text-white">{cat.name}</div>
                <div className="text-gray-500 font-mono text-[9px] mt-1 tracking-wider uppercase">
                  {isSelected ? "ACTIVE FILTER" : "CLICK TO FILTER"}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto mb-16">
        <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
          {selectedCategory === "all" ? (
            <div className="flex gap-4 font-mono text-xs tracking-widest uppercase">
              <button
                onClick={() => setActiveFilter("rated")}
                className={`pb-4 relative ${
                  activeFilter === "rated" ? "text-[#ccff00]" : "text-gray-400"
                }`}
              >
                01. TOP PROTOCOL BATCH
                {activeFilter === "rated" && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ccff00]"></span>
                )}
              </button>
              <button
                onClick={() => setActiveFilter("arrivals")}
                className={`pb-4 relative ${
                  activeFilter === "arrivals"
                    ? "text-[#ccff00]"
                    : "text-gray-400"
                }`}
              >
                02. NEW PIPELINE INTAKE
                {activeFilter === "arrivals" && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ccff00]"></span>
                )}
              </button>
            </div>
          ) : (
            <div className="font-mono text-xs text-[#ccff00] uppercase tracking-widest">
              // FILTERED STREAM: {selectedCategory.replace("-", " ")}
            </div>
          )}
        </div>

        {loading || categoryLoading ? (
          <div className="text-center font-mono text-sm text-gray-500 py-12 animate-pulse">
            // BUFFERING LIVE PIPELINE DATA...
          </div>
        ) : apiError ? (
          <div className="text-center font-mono text-sm text-red-400 py-12">
            // ERROR: {apiError}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayedProducts.map((product, i) => {
              const isInCart =
                cart && cart.some((item) => item.id === product.id);

              return (
                <div
                  key={product.id || i}
                  className="border border-white/5 bg-[#0f121d]/30 backdrop-blur-sm rounded-2xl overflow-hidden group hover:border-white/10 transition-all flex flex-col justify-between p-4"
                >
                  <NavLink to={`/product/${product.id}`} className="block cursor-pointer">
                    <div className="relative aspect-square w-full bg-[#0c0e17]/50 rounded-xl flex items-center justify-center overflow-hidden border border-white/[0.02]">
                      <img
                        src={product.img}
                        alt={product.name}
                        className="max-h-44 w-full object-cover group-hover:scale-105 transition-transform duration-500 rounded-xl"
                      />
                      <div className="absolute top-3 left-3 font-mono text-[9px] bg-[#0c0e17]/80 backdrop-blur-md text-[#ccff00] px-2 py-0.5 rounded border border-white/10 flex items-center gap-1">
                        <i className="fa-solid fa-star text-[9px]"></i>{" "}
                        {product.rating}
                      </div>
                    </div>
                  </NavLink>

                  <div className="pt-4 space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <NavLink to={`/product/${product.id}`} className="block max-w-[70%] hover:text-[#ccff00] transition-colors">
                        <h4 className="text-white font-bold text-sm truncate">
                          {product.name}
                        </h4>
                      </NavLink>
                      <span className="font-mono text-sm font-black text-[#ccff00]">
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
                          Added
                        </>
                      ) : (
                        <>
                          <i className="fa-solid fa-cart-plus mr-1"></i> Add
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;