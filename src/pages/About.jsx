import React, { useState } from "react";
import { NavLink } from "react-router";

export const About = () => {
  const [activeTab, setActiveTab] = useState("story");
  const [hoveredMember, setHoveredMember] = useState(0);

  const team = [
    {
      letter: "A",
      name: "Ankush Kumawat",
      role: "Founder & CEO",
      color: "bg-[#ccff00] text-black",
      bio: "Obsessed with creating frictionless shopping experiences. Former systems architect.",
    },
    {
      letter: "P",
      name: "Priya Mehta",
      role: "Head of Product",
      color: "bg-[#2563eb] text-white",
      bio: "Curates the premium tech catalog and ensures every product aligns with Nexus standards.",
    },
    {
      letter: "R",
      name: "Rohan Verma",
      role: "Lead Engineer",
      color: "bg-[#a855f7] text-white",
      bio: "Building the lightning-fast checkout algorithms and core infrastructure.",
    },
    {
      letter: "G",
      name: "GunGun Shrama",
      role: "Design Director",
      color: "bg-[#f43f5e] text-white",
      bio: "Crafting the immersive visual identity and luxury layouts of the store.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0c0e17] text-[#f3f4f6] font-sans py-20 px-4 sm:px-8 lg:px-24 relative overflow-hidden selection:bg-[#ccff00] selection:text-black">
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#38bdf8]/5 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-[#ccff00]/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 space-y-6">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter text-white leading-none">
          About{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-600">
            NEXUS
          </span>
          <br />
          <span className="text-[#ccff00] drop-shadow-[0_0_15px_rgba(204,255,0,0.2)]">
            store..
          </span>
        </h1>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 mb-24 items-stretch">
        <div className="lg:col-span-4 flex flex-col justify-between gap-4 border border-white/5 bg-[#0f121d]/40 backdrop-blur-md p-6 rounded-2xl">
          <div className="space-y-3">
            <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-gray-500 mb-4">
              Select Directory
            </span>
            {[
              {
                id: "story",
                label: "01 // OUR STORY",
                sub: "How Nexus was compiled",
              },
              {
                id: "stats",
                label: "02 // LIVE STATISTICS",
                sub: "Current performance metrics",
              },
              {
                id: "values",
                label: "03 // CORE PROTOCOLS",
                sub: "What we enforce daily",
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex flex-col group ${
                  activeTab === tab.id
                    ? "bg-[#ccff00] border-transparent text-[#0c0e17]"
                    : "bg-white/[0.01] border-white/5 hover:border-white/10 hover:bg-white/[0.03]"
                }`}
              >
                <span
                  className={`font-mono text-[11px] font-bold tracking-wider ${activeTab === tab.id ? "text-black" : "text-white"}`}
                >
                  {tab.label}
                </span>
                <span
                  className={`text-[11px] mt-1 font-light ${activeTab === tab.id ? "text-black/70" : "text-gray-400"}`}
                >
                  {tab.sub}
                </span>
              </button>
            ))}
          </div>

          <div className="font-mono text-[10px] text-gray-600 border-t border-white/5 pt-4 mt-6 lg:mt-0 tracking-widest">
            ENCRYPTION: AES-256 // VERIFIED
          </div>
        </div>

        <div className="lg:col-span-8 border border-white/10 bg-[#0f121d]/20 backdrop-blur-xl p-8 sm:p-12 rounded-3xl flex flex-col justify-center min-h-[350px] transition-all duration-500">
          {activeTab === "story" && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-3xl font-mono uppercase tracking-[0.3em] text-[#ccff00]">
                Our Story
              </h3>
              <p className="text-gray-300 font-light leading-relaxed text-base sm:text-lg tracking-wide">
                SkyMart started in 2022 as a small side project — two engineers
                tired of bloated, slow e-commerce experiences. We asked
                ourselves: what if shopping online was actually enjoyable?
              </p>
              <p className="text-gray-400 font-light leading-relaxed text-sm sm:text-base tracking-wide">
                Three years later, SkyMart serves over 50,000 customers across
                the country. We stock electronics, fashion, jewelry, and
                everyday essentials — all at prices that don't require a second
                mortgage.
              </p>
              <p className="text-gray-400 font-light leading-relaxed text-sm sm:text-base tracking-wide">
                We're still the same team at heart: obsessed with speed,
                transparency, and making you feel good about every purchase you
                make here.
              </p>
            </div>
          )}

          {activeTab === "stats" && (
            <div className="grid grid-cols-2 gap-4 animate-fade-in">
              {[
                { val: "20K+", label: "ACTIVE CATALOG ITEMS" },
                { val: "50K+", label: "VERIFIED NODES (USERS)" },
                { val: "4.9", label: "SATISFACTION COEFFICIENT" },
                { val: "99%", label: "DISPATCH EFFICIENCY" },
              ].map((s, i) => (
                <div
                  key={i}
                  className="border border-white/5 bg-white/[0.01] p-6 rounded-2xl group hover:border-[#ccff00]/30 transition-all"
                >
                  <div className="text-4xl font-black text-white tracking-tighter group-hover:text-[#ccff00] transition-colors">
                    {s.val}
                  </div>
                  <div className="text-[10px] font-mono tracking-widest text-gray-500 mt-2">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "values" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-fade-in">
              {[
                {
                  name: "Absolute Integrity",
                  desc: "No simulated reviews, no artificial scalping. Raw authentic grade products.",
                },
                {
                  name: "Zero Latency",
                  desc: "Instantaneous dispatch architecture designed to beat target timelines.",
                },
                {
                  name: "Unified Support",
                  desc: "Human-centric error resolution protocols open 24/7/365.",
                },
                {
                  name: "Hyper Curation",
                  desc: "Strict manual assessment filters applied to every inventory batch.",
                },
              ].map((v, i) => (
                <div key={i} className="space-y-1">
                  <h4 className="text-white font-bold tracking-wide text-sm flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ccff00]"></span>{" "}
                    {v.name}
                  </h4>
                  <p className="text-gray-400 text-xs font-light leading-relaxed pl-3.5">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto mb-24">
        <div className="mb-10 flex flex-col md:flex-row items-start md:items-end justify-between border-b border-white/5 pb-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white uppercase mt-1">
              Meet the Team
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-2">
            {team.map((member, i) => (
              <div
                key={i}
                onMouseEnter={() => setHoveredMember(i)}
                className={`p-4 rounded-xl cursor-pointer flex items-center justify-between border transition-all duration-300 ${
                  hoveredMember === i
                    ? "bg-white/[0.04] border-white/20 shadow-xl"
                    : "bg-transparent border-transparent opacity-50 hover:opacity-80"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`h-10 w-10 rounded-full flex items-center justify-center font-black ${member.color}`}
                  >
                    {member.letter}
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm tracking-wide">
                      {member.name}
                    </div>
                    <div className="text-gray-400 font-mono text-[9px] uppercase tracking-widest">
                      {member.role}
                    </div>
                  </div>
                </div>
                <i
                  className={`fa-solid fa-chevron-right text-xs text-[#ccff00] transition-transform duration-300 ${hoveredMember === i ? "translate-x-1" : "opacity-0"}`}
                ></i>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 border border-white/5 bg-gradient-to-br from-white/[0.02] to-transparent p-8 rounded-3xl min-h-[220px] flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 font-mono text-[60px] font-black text-white/[0.01] select-none leading-none p-4">
              {team[hoveredMember].letter}
            </div>

            <div className="space-y-4">
              <span className="font-mono text-[9px] text-[#ccff00] border border-[#ccff00]/20 bg-[#ccff00]/5 px-2.5 py-1 rounded-md uppercase tracking-wider">
                OPERATOR PROFILE
              </span>
              <h3 className="text-2xl font-black text-white tracking-wide uppercase mt-2">
                {team[hoveredMember].name}
              </h3>
              <p className="text-gray-400 font-light text-sm sm:text-base leading-relaxed tracking-wide">
                {team[hoveredMember].bio}
              </p>
            </div>

            <div className="border-t border-white/5 pt-4 mt-6 font-mono text-[10px] text-gray-500 flex justify-between tracking-widest">
              <div>ROLE: {team[hoveredMember].role.toUpperCase()}</div>
              <div>DEPT: EXEC_CORE</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto border border-[#ccff00]/20 bg-[#ccff00]/[0.02] rounded-3xl p-10 sm:p-16 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group hover:border-[#ccff00]/40 transition-all duration-500">
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#ccff00]/5 rounded-full blur-3xl group-hover:bg-[#ccff00]/10 transition-all duration-500"></div>

        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
            Ready to shop?
          </h2>
          <p className="text-gray-400 font-light text-sm max-w-md tracking-wide">
            Explore thousands of products at unbeatable prices.
          </p>
        </div>

        <NavLink
          to="/shop"
          className="inline-flex items-center gap-3 bg-[#ccff00] text-[#0c0e17] font-bold text-xs font-mono uppercase tracking-[0.2em] px-8 py-4 rounded-xl hover:bg-white hover:text-black transition duration-300 shadow-2xl shadow-[#ccff00]/10 active:scale-[0.98] shrink-0"
        >
          Shop Now  <i className="fa-solid fa-arrow-right text-xs"></i>
          
        </NavLink>
      </div>
    </div>
  );
};

export default About;
