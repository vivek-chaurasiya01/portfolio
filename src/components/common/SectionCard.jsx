import React from 'react';

/**
 * Unified crisp white framed section box with subtle shadow, border,
 * and 4 emerald corner accents used across all portfolio sections.
 */
const SectionCard = ({ id, children, className = '', cardClassName = '' }) => {
  return (
    <section
      id={id}
      className={`scroll-mt-24 relative z-10 max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 py-3 sm:py-4 ${className}`}
    >
      <div
        className={`relative bg-white border border-gray-200/90 shadow-[0_8px_28px_rgba(15,23,42,0.06)] hover:border-emerald-300/80 transition-colors duration-300 p-5 sm:p-8 lg:p-10 overflow-hidden ${cardClassName}`}
      >
        {/* Corner Emerald Bracket Accents */}
        <span
          aria-hidden="true"
          className="absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 border-emerald-500/80 pointer-events-none"
        />
        <span
          aria-hidden="true"
          className="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 border-emerald-500/80 pointer-events-none"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 border-emerald-500/80 pointer-events-none"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 border-emerald-500/80 pointer-events-none"
        />

        {children}
      </div>
    </section>
  );
};

export default SectionCard;
