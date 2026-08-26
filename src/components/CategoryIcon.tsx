import {
  DumbbellIcon,
  GiftIcon,
  GridIcon,
  HeadphonesIcon,
  HomeIcon,
} from '@/components/icons';

/**
 * Maps a category slug to its icon. Categories are shop-defined data, so an
 * unknown slug falls back to the generic grid rather than rendering nothing.
 */
const ICONS: Record<string, (props: { className?: string }) => JSX.Element> = {
  fitness: DumbbellIcon,
  gadgets: HeadphonesIcon,
  household: HomeIcon,
  gifts: GiftIcon,
};

export function CategoryIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = ICONS[slug] ?? GridIcon;
  return <Icon className={className} />;
}
