import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext.jsx";

const Navbar = () => {
  const { user, logout, cart } = useContext(AuthContext);
  const navigate = useNavigate();

  const totalCartItems = cart?.length || 0;

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 sm:px-12 py-4 bg-[#0c0e17]/80 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/60">
      
      <NavLink to="/" className="flex items-center gap-3 select-none group">
        <div className="h-2.5 w-2.5 rounded-full bg-[#ccff00] shadow-[0_0_12px_#ccff00] animate-pulse"></div>
        <div className="text-lg font-black tracking-[0.2em] text-white uppercase font-sans group-hover:text-[#ccff00] transition-colors duration-300">
          NEXUS<span className="text-gray-500 font-light group-hover:text-white transition-colors duration-300">STORE</span>
        </div>
      </NavLink>

      <div className="hidden md:flex items-center gap-8 font-mono text-[11px] tracking-[0.2em] uppercase">
        <NavLink
          to="/"
          className="text-gray-400 hover:text-[#ccff00] transition-colors duration-300 relative py-1 group"
        >
           Home 
          <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#ccff00] group-hover:w-full transition-all duration-300"></span>
        </NavLink>
        <NavLink
          to="/shop"
          className="text-gray-400 hover:text-[#ccff00] transition-colors duration-300 relative py-1 group"
        >
           Shop 
          <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#ccff00] group-hover:w-full transition-all duration-300"></span>
        </NavLink>
        <NavLink
          to="/about"
          className="text-gray-400 hover:text-[#ccff00] transition-colors duration-300 relative py-1 group"
        >
          About 
          <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#ccff00] group-hover:w-full transition-all duration-300"></span>
        </NavLink>
      </div>

      <div className="flex items-center gap-4">
        
        <NavLink 
          to="/cart"
          className="flex items-center gap-2 bg-[#141724] border border-white/5 hover:border-[#ccff00]/20 px-4 py-2 rounded-xl text-gray-400 hover:text-white transition duration-300 group"
        >
          <i className="fa-solid fa-bag-shopping text-gray-500 group-hover:text-[#ccff00] text-sm transition-colors"></i>
          <span className="text-white font-bold font-mono text-xs">
            {totalCartItems}
          </span>
        </NavLink>

        {user ? (
          <div className="flex items-center gap-4 border-l border-white/5 pl-4">
            <span className="text-[10px] font-mono tracking-widest text-gray-500 hidden sm:inline-block"> 
              <span className="text-[#ccff00] font-bold ml-1 uppercase">
                {user.username || user.email?.split("@")[0]}
              </span>
            </span>

            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="p-2.5 bg-red-500/5 hover:bg-red-500/10 text-red-400/70 hover:text-red-400 border border-red-500/10 hover:border-red-500/30 font-mono rounded-xl transition duration-300 active:scale-[0.95]"
              title="Terminate Session"
            >
              <i className="fa-solid fa-right-from-bracket text-sm"></i>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3 border-l border-white/5 pl-4">
            <NavLink
              to="/login"
              className="text-gray-400 hover:text-white font-mono text-[10px] uppercase tracking-widest transition py-2 px-1"
            >
              Sign_In
            </NavLink>

            <NavLink
              to="/register"
              className="bg-[#ccff00] text-[#0c0e17] font-black uppercase tracking-[0.15em] text-[9px] px-4 py-2.5 rounded-xl hover:bg-white transition-all duration-300 active:scale-[0.95] shadow-lg shadow-[#ccff00]/5"
            >
              Register.exe
            </NavLink>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;