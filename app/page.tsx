"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Home() {
  // ⏳ COUNTDOWN LOGIC
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date("October 25, 2025 00:00:00").getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-cyan-500 selection:text-black overflow-x-hidden">
      
      {/* 🎥 CINEMATIC BACKGROUND */}
      <div 
        className="fixed inset-0 z-0 scale-105 animate-pulse-slow"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.3
        }}
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-t from-black via-black/80 to-transparent" />

      {/* 🧭 GLASS NAVBAR */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-4 border-b border-white/10 backdrop-blur-lg bg-black/20">
        <div className="text-xl md:text-2xl font-bold font-orbitron tracking-widest text-white hover:text-cyan-400 transition cursor-pointer">
          SAU<span className="text-cyan-500">TECH</span>
        </div>
        <Link href="/register">
          <button className="bg-cyan-600/20 hover:bg-cyan-500 hover:text-black border border-cyan-500/50 px-6 py-2 rounded-none font-bold transition-all duration-300 backdrop-blur-md uppercase tracking-wider text-sm">
            // Register_System
          </button>
        </Link>
      </nav>

      {/* ⚡ HERO SECTION */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4 pt-20">
        
        {/* Animated Badge */}
        <div className="animate-bounce inline-block px-4 py-1 rounded border border-cyan-500/50 bg-cyan-900/20 text-cyan-400 text-xs font-mono mb-8 tracking-[0.3em]">
          SYSTEM_ONLINE :: OCT 25-27
        </div>
        
        {/* Glitch Title */}
        <h1 className="text-6xl md:text-9xl font-black font-orbitron mb-6 leading-none tracking-tighter text-white drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
          SAU FEST <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-600 to-purple-600">
            RELOADED
          </span>
        </h1>
        
        <p className="text-gray-400 max-w-2xl text-lg md:text-xl mb-12 font-light leading-relaxed">
          The simulation begins at South Asian University. <br/>
          <span className="text-cyan-500 font-mono">500+ Nodes Connected. 48 Hours. 1 Goal.</span>
        </p>
        
        {/* ⏳ COUNTDOWN TIMER */}
        <div className="grid grid-cols-4 gap-4 md:gap-8 mb-12 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
          {[
            { label: "DAYS", value: timeLeft.days },
            { label: "HOURS", value: timeLeft.hours },
            { label: "MINS", value: timeLeft.minutes },
            { label: "SECS", value: timeLeft.seconds }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-3xl md:text-5xl font-bold font-orbitron text-white">{item.value}</span>
              <span className="text-[10px] md:text-xs text-gray-500 tracking-widest mt-1">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link href="/register" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 text-white font-bold text-lg rounded shadow-[0_0_20px_rgba(6,182,212,0.4)] transition transform hover:scale-[1.02] border-none font-orbitron">
              INITIALIZE PROTOCOL 🚀
            </button>
          </Link>
        </div>
      </main>

      {/* 🎞️ SCROLLING TICKER (Marquee) */}
      <div className="relative z-10 border-y border-white/10 bg-black py-3 overflow-hidden">
        <div className="whitespace-nowrap animate-marquee text-gray-500 font-mono text-sm tracking-widest">
          ⚡ SAU TECH FEST 2025 ⚡ REGISTRATIONS OPEN ⚡ HACK THE PLANET ⚡ ROBOTICS ⚡ AI REVOLUTION ⚡ SAU TECH FEST 2025 ⚡ REGISTRATIONS OPEN ⚡ HACK THE PLANET ⚡
        </div>
      </div>

      {/* 🧊 GLASS CARDS (Tracks) */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl md:text-5xl font-bold font-orbitron text-center mb-16 tracking-tighter">
          <span className="text-cyan-500">///</span> EVENT_TRACKS
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: "🤖", title: "Robotics & AI", desc: "Autonomous bots & neural networks." },
            { icon: "💻", title: "Hackathon", desc: "48 hours of pure coding adrenaline." },
            { icon: "🎮", title: "Game Dev", desc: "Build the next virtual reality." }
          ].map((track, i) => (
            <div key={i} className="group p-8 rounded-xl bg-gradient-to-b from-gray-900/80 to-black border border-white/10 hover:border-cyan-500 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              <div className="text-5xl mb-6 grayscale group-hover:grayscale-0 transition duration-300 transform group-hover:scale-110 origin-left">{track.icon}</div>
              <h3 className="text-2xl font-bold mb-2 font-orbitron text-white">{track.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{track.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="relative z-10 py-12 text-center text-gray-600 text-xs font-mono border-t border-white/5 bg-black">
        <p>SYSTEM_ID: SAU_2025 // SECURE CONNECTION ESTABLISHED</p>
      </footer>
    </div>
  );
}