'use client';
import React, { useEffect, useRef, useState } from 'react';

/**
 * Animates children smoothly from left, right, or bottom whenever they enter
 * the viewport (both when scrolling down and when scrolling back up).
 */
const ScrollReveal = ({
  children,
  direction = 'left',
  delay = 0,
  className = '',
}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          // Reset only once completely outside the viewport so re-scrolling animates smoothly without flicker
          const rect = entry.boundingClientRect;
          if (rect.top > window.innerHeight || rect.bottom < 0) {
            setIsVisible(false);
          }
        }
      },
      {
        threshold: 0.08,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'left'
      ? '-translate-x-10 sm:-translate-x-14 opacity-0'
      : direction === 'right'
      ? 'translate-x-10 sm:translate-x-14 opacity-0'
      : 'translate-y-8 opacity-0';

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: isVisible ? `${delay}ms` : '0ms',
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`transition-all duration-700 will-change-transform ${
        isVisible ? 'translate-x-0 translate-y-0 opacity-100' : hiddenTransform
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
