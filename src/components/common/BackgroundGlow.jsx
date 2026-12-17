import React from 'react';

/**
 * Global architectural background canvas:
 * - Ultra-light crisp white-mint base
 * - Subtle ambient emerald & sky radial lighting
 * - Delicate hairline grid + soft dot intersections
 * - Continuous 1440px vertical structural frame rails
 */
const BackgroundGlow = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#fcfefd]"
    >
      {/* Subtle Ambient Emerald & Teal Studio Lighting */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(ellipse 70% 50% at 85% 6%, rgba(16, 185, 129, 0.06), transparent 70%)',
            'radial-gradient(ellipse 60% 50% at 8% 45%, rgba(5, 150, 105, 0.045), transparent 70%)',
            'radial-gradient(ellipse 65% 50% at 84% 86%, rgba(14, 165, 233, 0.035), transparent 70%)',
          ].join(', '),
        }}
      />

      {/* Light Architectural Blueprint Grid (64px) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(5, 150, 105, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(5, 150, 105, 0.04) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Soft Micro Dot Matrix (32px) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(5, 150, 105, 0.085) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Continuous 1440px Vertical Structural Frame Rails */}
      <div className="max-w-[1440px] mx-auto h-full border-x border-emerald-600/[0.08] relative">
        <div className="hidden xl:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-emerald-600/[0.06] via-emerald-600/[0.04] to-emerald-600/[0.06]" />
      </div>

      {/* Subtle Top & Bottom Edge Fade */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/60 to-transparent" />
    </div>
  );
};

export default BackgroundGlow;
