'use client';

import { create } from 'zustand';

/**
 * The active category chip, lifted out of <Catalog> so the "Shop by category"
 * tiles further up the homepage can drive the same one grid — the whole point
 * of a single shopping page.
 */
type CatalogFilterState = {
  /** Category id, or 'all'. */
  active: string;
  setActive: (id: string) => void;
};

export const useCatalogFilter = create<CatalogFilterState>((set) => ({
  active: 'all',
  setActive: (active) => set({ active }),
}));

/** Selects a category and scrolls the grid into view. */
export function focusCatalog(categoryId: string) {
  useCatalogFilter.getState().setActive(categoryId);
  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
