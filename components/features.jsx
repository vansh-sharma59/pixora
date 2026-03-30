"use client";

import { useIntersectionObserver } from "@/hooks/use-landing-hooks";
import { useState } from "react";

const FeatureItem = ({ icon, title, description, isActive, onMouseEnter }) => {
  return (
    <div
      onMouseEnter={onMouseEnter}
      className={`relative p-6 cursor-pointer transition-all duration-500 rounded-2xl border ${
        isActive
          ? "bg-white/10 border-blue-500/50 translate-x-4"
          : "bg-transparent border-transparent opacity-50 hover:opacity-80"
      }`}
    >
      <div className="flex items-start gap-5">
        <span className="text-3xl">{icon}</span>
        <div>
          <h3 className="text-xl font-bold text-white mb-2 tracking-tight">
            {title}
          </h3>
          <p className="text-gray-400 leading-snug max-w-sm">{description}</p>
        </div>
      </div>
      {isActive && (
        <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-12 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)]" />
      )}
    </div>
  );
};

const FeaturesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [ref, isVisible] = useIntersectionObserver();

  const features = [
    {
      icon: "✂️",
      title: "Smart Crop & Resize",
      description:
        "Interactive cropping with aspect ratio constraints and intelligent resizing.",
      previewColor: "from-blue-500/20",
    },
    {
      icon: "🎨",
      title: "Color & Light Adjustment",
      description:
        "Professional brightness, contrast, and saturation controls with real-time preview.",
      previewColor: "from-purple-500/20",
    },
    {
      icon: "🤖",
      title: "AI Background Removal",
      description:
        "Remove or replace backgrounds instantly using advanced edge detection.",
      previewColor: "from-cyan-500/20",
    },
    {
      icon: "🔧",
      title: "AI Content Editor",
      description:
        "Edit images with natural language prompts. Remove or add elements easily.",
      previewColor: "from-indigo-500/20",
    },
    {
      icon: "📏",
      title: "Image Extender",
      description:
        "Expand your canvas in any direction with seamless generative fill.",
      previewColor: "from-pink-500/20",
    },
    {
      icon: "⬆️",
      title: "AI Upscaler",
      description:
        "Enhance resolution up to 4x while preserving crisp details.",
      previewColor: "from-emerald-500/20",
    },
  ];

  return (
    <section
      ref={ref}
      className={`py-32 transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
      id="features"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Centered Headline Section */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-6">
            Powerful AI Features
          </h2>
        </div>

        {/* Interactive Layout */}
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Left Side: The List */}
          <div className="w-full lg:w-1/2 space-y-4">
            {features.map((feature, index) => (
              <FeatureItem
                key={index}
                {...feature}
                isActive={activeIndex === index}
                onMouseEnter={() => setActiveIndex(index)}
              />
            ))}
          </div>

          {/* Right Side: The Interactive Visual */}
          <div className="w-full lg:w-1/2 relative h-[500px] flex items-center justify-center">
            {/* Animated Glow Background */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${features[activeIndex].previewColor} to-transparent blur-[100px] rounded-full transition-all duration-700`}
            />

            {/* The "Glass" Display */}
            <div className="relative w-full h-full rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl flex flex-col items-center justify-center p-12 overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-0 w-full p-4 border-b border-white/5 bg-white/5 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>

              {/* Dynamic Icon Display */}
              <div className="text-[120px] filter drop-shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-500 transform hover:scale-110">
                {features[activeIndex].icon}
              </div>

              <div className="mt-8 text-center">
                <p className="text-blue-400 font-mono text-sm mb-2 uppercase tracking-tighter">
                  AI_Module_Active
                </p>
                <h4 className="text-2xl font-bold text-white uppercase tracking-widest">
                  {features[activeIndex].title}
                </h4>
              </div>

              {/* Decorative "Scanning" Line */}
              <div className="absolute inset-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent top-0 animate-scan" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
