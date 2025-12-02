"use client";

import React from "react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white font-sans overflow-hidden">

      {/* Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden -z-20 pointer-events-none">
        <div className="orb orb1 bg-blue-500/20"></div>
        <div className="orb orb2 bg-blue-400/15"></div>
        <div className="orb orb3 bg-blue-300/10"></div>
      </div>

      {/* Parallax Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-blue-500/10 blur-[180px] animate-slow-pulse" />
      </div>

      {/* Header */}
      <header className="w-full py-4 px-4 sm:px-6 flex justify-between items-center bg-black/80 backdrop-blur border-b border-blue-900 shadow-lg animate-fade-in">
        <h1 className="relative text-2xl sm:text-4xl font-bold text-blue-400 shimmer"></h1>

        <nav className="space-x-2 sm:space-x-4 flex items-center">
          <Link
            href="/login"
            className="px-3 py-1.5 text-sm sm:px-4 sm:py-2 rounded-full border border-blue-400/40 hover:bg-blue-400/20 hover:text-white transition"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="px-3 py-1.5 text-sm sm:px-4 sm:py-2 rounded-full border border-blue-400/40 hover:bg-blue-400/20 hover:text-white transition"
          >
            Register
          </Link>
        </nav>
      </header>

      {/* Hero Section: Black-Blue Theme */}
      <main
        className="flex flex-col items-center text-center px-4 sm:px-12 py-20 sm:py-32 animate-fade-in-slow w-full"
        style={{
          backgroundImage: "linear-gradient(to bottom, #000 80%, #001f4d 95%, #0033aa 100%)",
          minHeight: "calc(100vh - 64px)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
        <h2 className="text-3xl sm:text-5xl font-bold mb-4 text-white-400 drop-shadow-[0_0_10px_rgba(0,123,255,0.5)]">
          KIM'S SPACE
        </h2>

        <p className="max-w-xl text-blue-200/80 mb-4 text-base sm:text-xl leading-relaxed">
          My private space, where dark meets calm blue vibes.
        </p>

        {/* Removed the horizontal line here */}
      </main>

      {/* Footer */}
      <footer className="mt-auto py-6 text-center text-sm text-blue-200/50 border-t border-blue-900 bg-black/80 backdrop-blur shadow-inner animate-fade-in-slow">
        <p className="hover:text-blue-400 transition">
          © {new Date().getFullYear()} Kim • All rights reserved
        </p>
      </footer>

      {/* Animations & Orbs CSS */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slow-pulse {
          0%, 100% { opacity: 0.25; }
          50% { opacity: 0.35; }
        }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
        @keyframes shimmer {
          0% { background-position: -200px 0; }
          100% { background-position: 200px 0; }
        }
        .animate-fade-in { animation: fade-in 0.9s ease-out forwards; }
        .animate-fade-in-slow { animation: fade-in 1.4s ease-out forwards; }
        .animate-slow-pulse { animation: slow-pulse 6s ease-in-out infinite; }

        .shimmer {
          background: linear-gradient(90deg, #00aaff, #ffffff60, #00aaff);
          background-size: 200px 100%;
          -webkit-background-clip: text;
          color: transparent;
          animation: shimmer 2.5s infinite linear;
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.15;
        }
        .orb1 { width: 350px; height: 350px; top: 10%; left: 5%; animation: float 6s ease-in-out infinite; }
        .orb2 { width: 280px; height: 280px; bottom: 15%; right: 8%; animation: float 7s ease-in-out infinite reverse; }
        .orb3 { width: 200px; height: 200px; top: 70%; left: 50%; animation: float 8s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
