import { useRef, useState } from "react";

const Pill = ({ text, className }) => (
  <div
    className={`absolute px-5 py-5 pr-[120px] rounded-xl bg-white/10 backdrop-blur-md text-white xl:text-xl lg:text-lg md:text-sm shadow-lg border border-white/10 ${className}`}
  >
    {text}
  </div>
);

export default function LaptopBeforeAfter() {
  const screenRef = useRef(null);
  const [pos, setPos] = useState(50);

  const updatePosition = (clientX) => {
    const rect = screenRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
    setPos(percentage);
  };

  const handleMouseMove = (e) => updatePosition(e.clientX);
  const handleTouchMove = (e) => updatePosition(e.touches[0].clientX);

  return (
    <div className="relative w-full max-w-5xl mx-auto">
      {/* Laptop Image */}
      <img
        src="/online-photo-editor-laptop.webp"
        alt="Laptop"
        className="w-full h-auto pointer-events-none"
      />

      {/* Screen Area */}
      <div
        ref={screenRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        className="absolute overflow-hidden"
        style={{
          top: "10%",
          left: "11%",
          width: "78%",
          height: "72%",
        }}
      >
        <div
          ref={screenRef}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="absolute overflow-hidden touch-none scale-150"
          style={{
            top: "16%",
            left: "14%",
            width: "72%",
            height: "65%",
          }}
        >
          {/* AFTER (base layer) */}
          <img
            src="/online-photo-editor-hero-after.webp"
            className="absolute inset-0 w-full h-full object-cover"
            alt="After"
          />

          {/* BEFORE (masked layer) */}
          <img
            src="/online-photo-editor-hero-before.webp"
            className="absolute inset-0 w-full h-full object-cover"
            alt="Before"
            style={{
              WebkitMaskImage: `linear-gradient(
        to right,
        black ${pos}%,
        transparent ${pos}%
      )`,
              maskImage: `linear-gradient(
        to right,
        black ${pos}%,
        transparent ${pos}%
      )`,
            }}
          />

          {/* Slider */}
          <div
            className="absolute top-0 bottom-0 w-[1px] bg-white pointer-events-none"
            style={{ left: `${pos}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -left-3 w-6 h-6 bg-white rounded-full shadow flex items-center justify-center">
              <span className="text-xs font-bold text-black">⇆</span>
            </div>
          </div>
        </div>
      </div>
      <Pill
        text="✨ Enhance AI"
        className="
    hidden md:block
    md:top-[28%] lg:top-[30%]
    md:left-[4%] xl:left-[2%]
  "
      />

      <Pill
        text="🎨 Color"
        className="
    hidden md:block
    md:bottom-[35%] md:left-[3%]
    xl:left-[4%]
  "
      />

      <Pill
        text="✂️ Crop"
        className="
    hidden md:block
    md:top-[22%] lg:top-[24%]
    md:right-[3%]
  "
      />

      <Pill
        text="☀️ Light"
        className="
    hidden lg:block
    md:top-[42%] lg:top-[44%]
    md:right-[6%] lg:right-[0%]
  "
      />

      <Pill
        text="⬛ Black & White"
        className="
    hidden md:block
    md:bottom-[28%] lg:bottom-[26%]
    md:right-[1%]
  "
      />
    </div>
  );
}
