"use client";

import FeaturesSection from "@/components/features";
import InteractiveStats from "@/components/interactive-stats";
import PricingSection from "@/components/pricing";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import LaptopBeforeAfter from "@/components/laptop-before-after";
// Hero Section Component
const HeroSection = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-start pt-20 pb-20 overflow-hidden">
      {/* 1. ARCHITECTURAL FRAME (Top corners) */}
      <div className="absolute top-3 left-10 w-20 h-20 border-t-2 border-l-2 border-white/10 pointer-events-none hidden lg:block" />
      <div className="absolute top-3 right-10 w-20 h-20 border-t-2 border-r-2 border-white/10 pointer-events-none hidden lg:block" />

      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* 2. THE "SCANNING" LABEL */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-blue-500" />
          <span className="text-xs font-mono text-blue-400 tracking-[0.3em] uppercase animate-pulse">
            System Initialization: AI_READY
          </span>
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-blue-500" />
        </div>

        {/* 3. BOLD OUTLINE TYPOGRAPHY */}
        <div
          className={`transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h1 className="text-5xl md:text-[120px] font-black leading-none tracking-tighter mb-6 uppercase">
            <span className="text-white">RAW POWER.</span>
            <br />
            <span
              className="text-transparent border-text"
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}
            >
              PURE CREATION.
            </span>
          </h1>

          <p className="text-gray-400 max-w-xl mx-auto mb-12 text-lg border-l border-r border-white/10 px-8">
            Transform your images with the power of artificial intelligence.
          </p>

          {/* 4. TECH-STYLE BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-24">
            <Link href="/dashboard">
              <Button variant="primary" size="xl">
                LAUNCH EDITOR
              </Button>
            </Link>

            <Button variant="glass" size="xl">
              BROWSE_DOCS
            </Button>
          </div>
        </div>

        {/* 5. THE CENTERPIECE */}
        <div className="relative max-w-5xl mx-auto">
          {/* Decorative side brackets for the laptop */}
          <div className="absolute -left-10 top-1/2 -translate-y-1/2 h-[80%] w-4 border-l border-y border-white/20 hidden xl:block" />
          <div className="absolute -right-10 top-1/2 -translate-y-1/2 h-[80%] w-4 border-r border-y border-white/20 hidden xl:block" />

          <div
            className={`transition-all duration-1000 delay-500 ${mounted ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
          >
            <LaptopBeforeAfter />
          </div>

          {/* Status bar under laptop */}
          <div className="mt-8 flex justify-between items-center text-[10px] font-mono text-gray-500 tracking-widest px-4 uppercase">
            <span>Lat: 40.7128° N</span>
            <span className="text-blue-500/50">
              Processing_Frame_Rendered_00.2s
            </span>
            <span>Lng: 74.0060° W</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main App Component
const App = () => {
  return (
    <div className="pt-36">
      <HeroSection />
      <InteractiveStats />
      <FeaturesSection />
      <PricingSection />

      {/* Final CTA Section */}
      <section className="py-20 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold mb-6">
            Ready to{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Create Something Amazing?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of creators who are already using AI to transform
            their images and bring their vision to life.
          </p>
          <Link href="/dashboard">
            <Button variant="primary" size="xl">
              🌟 Start Creating Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default App;
