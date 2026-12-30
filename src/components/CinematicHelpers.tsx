import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  decimals?: number;
}

/**
 * Smoothly counts from 0 to `target` using requestAnimationFrame when scrolled into view,
 * respecting prefers-reduced-motion.
 */
export function AnimatedCounter({ target, suffix = '', decimals = 0 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 1400;
          const startTime = performance.now();

          const tick = (now: number) => {
            const elapsed = Math.min((now - startTime) / duration, 1);
            // Smooth cubic ease-out
            const eased = 1 - Math.pow(1 - elapsed, 3);
            setDisplay(target * eased);
            if (elapsed < 1) {
              requestAnimationFrame(tick);
            } else {
              setDisplay(target);
            }
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString();

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

interface CinematicImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Photorealistic image component with graceful fallback and smooth opacity reveal on load.
 */
export function CinematicImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  loading = 'lazy',
}: CinematicImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setLoaded(false);
  }, [src]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (fallbackSrc && currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
        setLoaded(true);
      }}
      className={`${className} transition-opacity duration-700 ${
        loaded ? 'opacity-100' : 'opacity-85'
      }`}
    />
  );
}
