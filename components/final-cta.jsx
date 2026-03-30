"use client";

import Link from "next/link";
import { Button } from "./ui/button";

const FinalCTA = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background Decorative Element: Grid & Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-500/20 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium tracking-wide">
          Ready to transform your workflow?
        </div>

        <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-none">
          Stop editing. <br />
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Start Creating.
          </span>
        </h2>

        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Join over 10,000+ creators using our AI to turn imagination into
          high-quality visual reality in seconds.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/dashboard">
            <Button
              variant="primary"
              size="xl"
              className="px-12 py-8 text-lg rounded-2xl shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:shadow-[0_0_50px_rgba(59,130,246,0.6)] transition-all"
            >
              🌟 Start Creating Now
            </Button>
          </Link>
        </div>

        {/* Subtle trust badge */}
        <div className="mt-12 flex items-center justify-center gap-8 opacity-40 grayscale">
          <span className="text-white font-bold text-xl tracking-widest">
            ADOBE
          </span>
          <span className="text-white font-bold text-xl tracking-widest">
            CANVA
          </span>
          <span className="text-white font-bold text-xl tracking-widest">
            FIGMA
          </span>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
