import { ImageResponse } from 'next/og';

import { SHOP_NAME, SHOP_PHONE_DISPLAY } from '@/lib/config';

export const runtime = 'edge';
export const alt = `${SHOP_NAME} — online shop delivering across Male'`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#FFFFFF',
          color: '#1A1A1A',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 999,
              background: '#4C3A8F',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 30,
              fontWeight: 600,
            }}
          >
            GC
          </div>
          <div style={{ fontSize: 46, fontWeight: 600 }}>{SHOP_NAME}</div>
        </div>

        <div style={{ marginTop: 44, fontSize: 62, fontWeight: 700, lineHeight: 1.15, maxWidth: 900 }}>
          Everything you need, on one shopping page.
        </div>

        <div style={{ marginTop: 28, fontSize: 30, color: '#6B6B6B' }}>
          Free delivery in Male&apos; &amp; Hulhumale&apos; · Cash on delivery or bank transfer
        </div>

        <div style={{ marginTop: 44, display: 'flex', alignItems: 'center', gap: 16, fontSize: 34 }}>
          <div
            style={{
              background: '#4C3A8F',
              color: 'white',
              padding: '12px 28px',
              borderRadius: 999,
              fontWeight: 600,
            }}
          >
            {SHOP_PHONE_DISPLAY}
          </div>
          <div style={{ color: '#6B6B6B', fontSize: 28 }}>Call or WhatsApp to order</div>
        </div>
      </div>
    ),
    size,
  );
}
