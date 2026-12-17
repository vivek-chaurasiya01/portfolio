'use client';
import React, { useEffect, useRef, useState } from 'react';

/**
 * Image component with a smooth shimmer skeleton placeholder while loading
 * and automatic lazy-loading/async decoding for below-the-fold performance.
 */
export function SkeletonImage({
  src,
  alt = '',
  className = '',
  containerClassName = '',
  priority = false,
  fallback = null,
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  if ((!src || errored) && fallback) {
    return <>{fallback}</>;
  }

  const hasPositionClass = /\b(absolute|fixed|sticky)\b/.test(containerClassName);

  return (
    <div
      className={`${
        hasPositionClass ? '' : 'relative '
      }w-full h-full overflow-hidden bg-slate-100 ${containerClassName}`}
    >
      {!loaded && !errored && (
        <div
          aria-hidden="true"
          className="absolute inset-0 skeleton-shimmer z-10 pointer-events-none"
        />
      )}
      {src && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setErrored(true);
            setLoaded(true);
          }}
          className={`${className} transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}

/**
 * Card-shaped shimmer skeleton grid matching Services, Projects, and Blog cards.
 */
export function CardSkeletonGrid({ count = 6, rows = 3 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="w-full rounded-none border border-gray-200/90 bg-white overflow-hidden flex flex-col justify-between shadow-[0_10px_30px_rgba(15,23,42,0.06)]"
        >
          <div>
            {/* Framed 16:9 image skeleton */}
            <div className="p-3.5 pb-0">
              <div className="aspect-[16/9] w-full skeleton-shimmer border border-gray-200/70" />
            </div>

            <div className="p-6 pt-5 pb-4 space-y-4">
              {/* Icon + Title skeleton */}
              <div className="flex items-center gap-2.5 pb-3 border-b border-gray-100">
                <div className="w-9 h-9 skeleton-shimmer shrink-0" />
                <div className="h-5 w-3/4 skeleton-shimmer" />
              </div>

              {/* Description / checklist lines */}
              <div className="space-y-2">
                {Array.from({ length: rows }).map((__, lineIdx) => (
                  <div
                    key={lineIdx}
                    className={`h-3.5 skeleton-shimmer ${
                      lineIdx === rows - 1 ? 'w-2/3' : 'w-full'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Footer button skeleton */}
          <div className="p-6 pt-4 border-t border-gray-100 bg-gray-50/40">
            <div className="h-10 w-full skeleton-shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default SkeletonImage;
