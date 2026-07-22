import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { useNavigate,  NavLink } from "react-router";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [focusedField, setFocusedField] = useState(null);
  const [loginError, setLoginError] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoginError("");

    const savedUserData = localStorage.getItem("registeredUser");
    if (savedUserData) {
      const parsedUser = JSON.parse(savedUserData);
      if (parsedUser.email === email && parsedUser.password === password) {
        await login(email, password);
        navigate("/");
        return;
      }
    }
    setLoginError("Invalid email or password. Please try again.");
  };

  return (
    <div className="min-h-[calc(100vh)] w-full flex flex-col md:flex-row bg-[#0c0e17] text-[#f3f4f6] overflow-hidden relative font-sans selection:bg-[#ccff00] selection:text-black">
      <div className="absolute top-0 right-0 w-[50vw] h-[100vh] bg-gradient-to-bl from-[#ccff00]/5 via-transparent to-transparent pointer-events-none blur-3xl"></div>
      <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-[#ccff00]/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="w-full md:w-[55%] p-8 sm:p-16 lg:p-24 flex flex-col justify-between relative z-10 border-b md:border-b-0 md:border-r border-white/5 bg-[#0f121d]/30 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="h-2.5 w-2.5 rounded-full bg-[#ccff00] shadow-[0_0_12px_#ccff00] animate-pulse"></div>
          <span className="font-mono text-2xl tracking-[0.3em] text-gray-400 uppercase">
            NEXUS STORE
          </span>
        </div>

        <div className="my-auto space-y-10">
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-[0.85] select-none">
            SELECT <br />
            <span className="bg-clip-text bg-gradient-to-r from-gray-500 via-gray-400 to-[#f3f4f6]">
              FEW
            </span>
            .
          </h1>
          <p className="text-gray-400 font-light text-base sm:text-lg max-w-sm tracking-wide leading-relaxed">
            Sign in to view your orders, manage your cart, and discover
            exclusive tech deals curated just for you.
          </p>
        </div>

        <div className="font-mono text-[10px] text-gray-500 flex gap-8 tracking-widest">
          <div>STATUS: ONLINE</div>
          <div>SECURE SESSION</div>
        </div>
      </div>

      <div className="w-full md:w-[45%] p-8 sm:p-16 lg:p-24 flex flex-col justify-center relative z-10 bg-white/[0.01] backdrop-blur-md">
        <div className="mb-12">
          <h2 className="text-2xl font-bold tracking-tight text-white uppercase">
            Sign In
          </h2>
          <p className="text-gray-400 text-xs mt-1 font-light">
            Please enter your account details to access the dashboard.
          </p>
        </div>

        {loginError && (
          <div className="border border-red-500/20 bg-red-500/5 text-red-400 font-sans text-xs p-4 rounded-xl mb-8 tracking-wide flex items-center gap-2">
            <i className="fa-solid fa-circle-exclamation text-red-400"></i>
            {loginError}
          </div>
        )}

        <form onSubmit={handleFormSubmit} className="space-y-8">
          <div className="relative border-b border-white/10 py-2 transition-all duration-500 focus-within:border-white">
            <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-gray-500 mb-1">
              Email Address
            </span>
            <div className="flex items-center gap-3">
              <i
                className={`fa-regular fa-envelope text-lg transition-colors duration-300 w-5 text-center ${
                  focusedField === "email" ? "text-[#ccff00]" : "text-gray-600"
                }`}
              ></i>
              <input
                type="email"
                placeholder="name@domain.com"
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-transparent text-[#f3f4f6] text-base tracking-wide font-medium placeholder-gray-700 focus:outline-none py-1 transition-all duration-300"
              />
            </div>
            <div
              className={`absolute bottom-0 left-0 h-[1.5px] bg-[#ccff00] shadow-[0_0_10px_rgba(204,255,0,0.8)] transition-all duration-500 ${
                focusedField === "email" ? "w-full" : "w-0"
              }`}
            ></div>
          </div>

          <div className="relative border-b border-white/10 py-2 transition-all duration-500 focus-within:border-white">
            <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-gray-500 mb-1">
              Password
            </span>
            <div className="flex items-center gap-3">
              <i
                className={`fa-solid fa-lock text-lg transition-colors duration-300 w-5 text-center ${
                  focusedField === "password" ? "text-[#ccff00]" : "text-gray-600"
                }`}
              ></i>
              <input
                type="password"
                placeholder="••••••••••••"
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-transparent text-[#f3f4f6] text-base tracking-wide font-medium placeholder-gray-700 focus:outline-none py-1 transition-all duration-300"
              />
            </div>
            <div
              className={`absolute bottom-0 left-0 h-[1.5px] bg-[#ccff00] shadow-[0_0_10px_rgba(204,255,0,0.8)] transition-all duration-500 ${
                focusedField === "password" ? "w-full" : "w-0"
              }`}
            ></div>
          </div>

          <button
            type="submit"
            className="group rounded-xl w-full py-4 bg-[#ccff00] text-[#0c0e17] font-bold uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-black border border-transparent transition-all duration-300 active:scale-[0.99] shadow-lg shadow-[#ccff00]/5 flex items-center justify-center gap-2"
          >
            <span>Login</span>
            <i className="fa-solid fa-arrow-right transition-transform duration-300 group-hover:translate-x-1.5"></i>
          </button>
        </form>

        <p className="text-gray-500 text-xs font-mono mt-10 tracking-wider">
          Don't have an account?{" "}
          <NavLink
            to="/register"
            className="text-white font-bold hover:underline transition underline-offset-4 hover:text-[#ccff00]"
          >
            Register here
          </NavLink>
        </p>
      </div>
    </div>
  );
}

export default Login;