'use client';

import { useEffect, useRef, useState } from 'react';

type Props = {
  children: React.ReactNode;
  /** Stagger position within a group; 60ms apart, capped so long grids stay snappy. */
  index?: number;
  className?: string;
};

/**
 * Reveals its children once they scroll into view. IntersectionObserver rather
 * than a scroll handler, so it costs nothing on the main thread, and the CSS
 * bows out entirely under prefers-reduced-motion.
 */
export function Reveal({ children, index = 0, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Already in view on first paint (or no observer support): show immediately.
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible}
      className={`reveal ${className}`}
      style={{ '--reveal-delay': `${Math.min(index, 7) * 60}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
