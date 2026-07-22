import React, { useState } from "react";
import { useNavigate, NavLink } from "react-router";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [focusedField, setFocusedField] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [registerError, setRegisterError] = useState("");

  const navigate = useNavigate();

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setRegisterError("");

    if (password !== confirmPassword) {
      setRegisterError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setRegisterError("Password must be at least 6 characters.");
      return;
    }

    const userData = { name, email, password };
    localStorage.setItem("registeredUser", JSON.stringify(userData));

    navigate("/login");
  };

  return (
    <div className="h-100vh  p-18 w-full flex flex-col items-center justify-center md:flex-row bg-[#0c0e17] text-[#f3f4f6] overflow-hidden relative font-sans selection:bg-[#ccff00] selection:text-black">
      <div className="w-full md:w-[45%] p-5 sm:p-16 lg:p-24 flex flex-col justify-center relative z-10 bg-white/[0.01] backdrop-blur-md  rounded-4xl">
        <div className="mb-10">
          <h2 className="text-2xl font-bold tracking-tight text-white uppercase">
            Create Account
          </h2>
          <p className="text-gray-400 text-xs mt-1 font-light">
            Please enter your details to register your new account.
          </p>
        </div>

        {registerError && (
          <div className="border border-red-500/20 bg-red-500/5 text-red-400 font-sans text-xs p-4 rounded-xl mb-6 tracking-wide flex items-center gap-2">
            <i className="fa-solid fa-circle-exclamation text-red-400"></i>
            {registerError}
          </div>
        )}

        <form onSubmit={handleRegisterSubmit} className="space-y-6">
          <div className="relative border-b border-white/10 py-2 transition-all duration-500 focus-within:border-white">
            <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-gray-500 mb-1">
              Full Name
            </span>
            <div className="flex items-center gap-3">
              <i
                className={`fa-regular fa-user text-lg transition-colors duration-300 w-5 text-center ${
                  focusedField === "name" ? "text-[#ccff00]" : "text-gray-600"
                }`}
              ></i>
              <input
                type="text"
                placeholder="Name"
                onFocus={() => setFocusedField("name")}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-transparent text-[#f3f4f6] text-base tracking-wide font-medium placeholder-gray-700 focus:outline-none py-1 transition-all duration-300"
              />
            </div>
            <div
              className={`absolute bottom-0 left-0 h-[1.5px] bg-[#ccff00] shadow-[0_0_10px_rgba(204,255,0,0.8)] transition-all duration-500 ${
                focusedField === "name" ? "w-full" : "w-0"
              }`}
            ></div>
          </div>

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
                type={showPassword ? "text" : "password"}
                placeholder="••••••••••••"
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-transparent text-[#f3f4f6] text-base tracking-wide font-medium placeholder-gray-700 focus:outline-none py-1 transition-all duration-300"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-600 hover:text-white transition px-1 focus:outline-none"
              >
                <i
                  className={`fa-regular ${showPassword ? "fa-eye-slash" : "fa-eye"} text-sm`}
                ></i>
              </button>
            </div>
            <div
              className={`absolute bottom-0 left-0 h-[1.5px] bg-[#ccff00] shadow-[0_0_10px_rgba(204,255,0,0.8)] transition-all duration-500 ${
                focusedField === "password" ? "w-full" : "w-0"
              }`}
            ></div>
          </div>

          <div className="relative border-b border-white/10 py-2 transition-all duration-500 focus-within:border-white">
            <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-gray-500 mb-1">
              Confirm Password
            </span>
            <div className="flex items-center gap-3">
              <i
                className={`fa-solid fa-lock text-lg transition-colors duration-300 w-5 text-center ${
                  focusedField === "confirmPassword" ? "text-[#ccff00]" : "text-gray-600"
                }`}
              ></i>
              <input
                type="password"
                placeholder="••••••••••••"
                onFocus={() => setFocusedField("confirmPassword")}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full bg-transparent text-[#f3f4f6] text-base tracking-wide font-medium placeholder-gray-700 focus:outline-none py-1 transition-all duration-300"
              />
            </div>
            <div
              className={`absolute bottom-0 left-0 h-[1.5px] bg-[#ccff00] shadow-[0_0_10px_rgba(204,255,0,0.8)] transition-all duration-500 ${
                focusedField === "confirmPassword" ? "w-full" : "w-0"
              }`}
            ></div>
          </div>

          <button
            type="submit"
            className="group rounded-xl w-full py-4 bg-[#ccff00] text-[#0c0e17] font-bold uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-black border border-transparent transition-all duration-300 active:scale-[0.99] shadow-lg shadow-[#ccff00]/5 flex items-center justify-center gap-2"
          >
            <span>Register</span>
            <i className="fa-solid fa-arrow-right transition-transform duration-300 group-hover:translate-x-1.5"></i>
          </button>
        </form>

        <p className="text-gray-500 text-xs font-mono mt-10 tracking-wider">
          Already have an account?{" "}
          <NavLink
            to="/login"
            className="text-white font-bold hover:underline transition underline-offset-4 hover:text-[#ccff00]"
          >
            Sign in here
          </NavLink>
        </p>
      </div>
    </div>
  );
}

export default Register;