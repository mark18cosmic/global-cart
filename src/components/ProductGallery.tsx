'use client';

import Image from 'next/image';
import { useState } from 'react';

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const shown = images.length ? images : [];

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-xl border border-line bg-sand">
        {shown[active] && (
          <Image
            key={shown[active]}
            src={shown[active]}
            alt={name}
            fill
            priority
            sizes="(min-width: 768px) 45vw, 100vw"
            className="animate-fade-in object-cover"
          />
        )}
      </div>

      {shown.length > 1 && (
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          {shown.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1} of ${shown.length}`}
              aria-current={i === active}
              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg ring-2 transition ${
                i === active ? 'ring-brand' : 'ring-line hover:ring-muted/50'
              }`}
            >
              <Image src={src} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
