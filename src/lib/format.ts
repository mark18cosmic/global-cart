/** MVR currency formatting used across the storefront. */
export function formatMVR(amount: number) {
  return new Intl.NumberFormat('en-MV', {
    style: 'currency',
    currency: 'MVR',
    currencyDisplay: 'code',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
    .format(amount)
    .replace('MVR', 'MVR ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Short form for badges where space is tight: "MVR 2,450". */
export function formatMVRShort(amount: number) {
  const rounded = Number.isInteger(amount) ? amount : Math.round(amount * 100) / 100;
  return `MVR ${new Intl.NumberFormat('en-US', {
    minimumFractionDigits: Number.isInteger(rounded) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(rounded)}`;
}

/** Human order reference derived from the order UUID, e.g. "GC-4F2A9C". */
export function orderRef(id: string) {
  return `GC-${id.replace(/-/g, '').slice(0, 6).toUpperCase()}`;
}
