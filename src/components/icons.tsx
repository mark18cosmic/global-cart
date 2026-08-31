/**
 * Icon set — a single stroke system so the UI reads as one family.
 * 24×24 grid, 1.75 stroke, round caps, currentColor. No emoji in chrome.
 */

type IconProps = { className?: string };

const S = 'h-5 w-5';

function Svg({ className = S, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {children}
    </svg>
  );
}

/* ---------------------------------------------------------------- contact -- */

export function PhoneIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M6.5 4h-2A1.5 1.5 0 0 0 3 5.6C3.4 13 11 20.6 18.4 21a1.5 1.5 0 0 0 1.6-1.5v-2a1.2 1.2 0 0 0-1-1.2l-2.7-.5a1.2 1.2 0 0 0-1.1.4l-1.2 1.3a13.5 13.5 0 0 1-5.5-5.5l1.3-1.2a1.2 1.2 0 0 0 .4-1.1L9.7 7a1.2 1.2 0 0 0-1.2-1Z" />
    </Svg>
  );
}

export function WhatsAppIcon({ className = S }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.2 15.03l-.3-.18-3.08.89.9-3-.2-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.2 4c-.16 0-.42.06-.64.3-.22.24-.85.83-.85 2.02s.87 2.34.99 2.5c.12.16 1.7 2.71 4.18 3.7 2.06.81 2.48.65 2.93.61.45-.04 1.45-.59 1.66-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28-.24-.12-1.45-.72-1.67-.8-.22-.08-.39-.12-.55.12s-.63.8-.77.96c-.14.16-.28.18-.52.06a6.68 6.68 0 0 1-1.97-1.21 7.4 7.4 0 0 1-1.36-1.7c-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.33-.74-1.81-.19-.47-.39-.41-.53-.42h-.45Z" />
    </svg>
  );
}

/* ------------------------------------------------------------------- shop -- */

export function CartIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M2.5 3.5h1.8a1 1 0 0 1 1 .8L6 7m0 0 1.6 7.4a1.5 1.5 0 0 0 1.5 1.2h7.5a1.5 1.5 0 0 0 1.5-1.2L20 7H6Z" />
      <circle cx="9.5" cy="19.5" r="1.5" />
      <circle cx="17" cy="19.5" r="1.5" />
    </Svg>
  );
}

export function TruckIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M2.5 7a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v9.5H5" />
      <path d="M13.5 10H17l3.5 3.5v3H19" />
      <path d="M9 16.5H8" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </Svg>
  );
}

export function BanknoteIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="2.5" y="6" width="19" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 10v4M18 10v4" />
    </Svg>
  );
}

export function LandmarkIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M3 9.5 12 4l9 5.5" />
      <path d="M6 12v6M12 12v6M18 12v6" />
      <path d="M3.5 20.5h17" />
    </Svg>
  );
}

export function ShieldCheckIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 3.2 5 6v5.2c0 4.2 2.9 7.9 7 9 4.1-1.1 7-4.8 7-9V6l-7-2.8Z" />
      <path d="m9.2 12 2 2 3.6-3.7" />
    </Svg>
  );
}

export function SearchIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </Svg>
  );
}

export function StarIcon({ className = S }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="m12 3.2 2.7 5.6 6.1.9-4.4 4.3 1.1 6.1L12 17.2l-5.5 2.9 1.1-6.1L3.2 9.7l6.1-.9L12 3.2Z" />
    </svg>
  );
}

/* ------------------------------------------------------------- categories -- */

export function GridIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.6" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.6" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.6" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.6" />
    </Svg>
  );
}

export function DumbbellIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M8 12h8" />
      <rect x="4.5" y="8.5" width="3.5" height="7" rx="1.2" />
      <rect x="16" y="8.5" width="3.5" height="7" rx="1.2" />
      <path d="M2.5 10.5v3M21.5 10.5v3" />
    </Svg>
  );
}

export function HeadphonesIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
      <rect x="2.5" y="14" width="4" height="6.5" rx="2" />
      <rect x="17.5" y="14" width="4" height="6.5" rx="2" />
    </Svg>
  );
}

export function HomeIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 10.3 12 4l8 6.3V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9.7Z" />
      <path d="M9.5 21v-6h5v6" />
    </Svg>
  );
}

export function GiftIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3" y="10" width="18" height="10.5" rx="1.5" />
      <path d="M2 7h20v3H2zM12 7v13.5" />
      <path d="M12 7S10.8 3.5 8.5 3.5a1.75 1.75 0 0 0 0 3.5H12ZM12 7s1.2-3.5 3.5-3.5a1.75 1.75 0 0 1 0 3.5H12Z" />
    </Svg>
  );
}

/* ----------------------------------------------------------------- system -- */

export function CloseIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M6 6 18 18M18 6 6 18" />
    </Svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </Svg>
  );
}

export function ChevronIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="m9 5 7 7-7 7" />
    </Svg>
  );
}

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </Svg>
  );
}

/* --------------------------------------------------------------- homepage -- */

export function SparkleIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9 12 3.5Z" />
      <path d="M18.5 4v2.6M17.2 5.3h2.6" />
    </Svg>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </Svg>
  );
}

export function TagIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M11.6 3.5H20v8.4l-8.7 8.7a1.6 1.6 0 0 1-2.3 0l-6.1-6.1a1.6 1.6 0 0 1 0-2.3l8.7-8.7Z" />
      <circle cx="16.2" cy="7.8" r="1.3" />
    </Svg>
  );
}

export function PackageIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M20.5 7.8v8.4a1.6 1.6 0 0 1-.85 1.42l-6.9 3.72a1.6 1.6 0 0 1-1.5 0l-6.9-3.72a1.6 1.6 0 0 1-.85-1.41V7.8" />
      <path d="m3.9 7 7.35-3.96a1.6 1.6 0 0 1 1.5 0L20.1 7l-7.35 3.96a1.6 1.6 0 0 1-1.5 0L3.9 7Z" />
      <path d="M12 11v9.7" />
    </Svg>
  );
}

export function ChartIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 19.5h16" />
      <path d="M7 19.5v-6M12 19.5V7M17 19.5v-9" />
    </Svg>
  );
}

export function UsersIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="10" cy="8.5" r="3.4" />
      <path d="M3.8 19.5a6.4 6.4 0 0 1 12.4 0" />
      <path d="M16.4 5.6a3.4 3.4 0 0 1 0 6.5M18 19.5a6.5 6.5 0 0 0-1.4-4" />
    </Svg>
  );
}

export function PlusIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 5v14M5 12h14" />
    </Svg>
  );
}

export function TrashIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4.5 6.5h15M9.5 6.5V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v1.5" />
      <path d="M6.5 6.5 7.3 19a1.5 1.5 0 0 0 1.5 1.4h6.4a1.5 1.5 0 0 0 1.5-1.4l.8-12.5" />
      <path d="M10.5 10v6.5M13.5 10v6.5" />
    </Svg>
  );
}

export function PencilIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M16.2 3.9a2 2 0 0 1 2.9 2.9L8 17.9l-3.8 1 1-3.8L16.2 3.9Z" />
      <path d="m14.6 5.5 3.9 3.9" />
    </Svg>
  );
}

export function RefreshIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M20 11.5a8 8 0 1 0-.7 4.5" />
      <path d="M20 4.5v5h-5" />
    </Svg>
  );
}

export function ImageIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.2" />
      <circle cx="9" cy="9.8" r="1.6" />
      <path d="m4.2 17 4.4-4.3a1.6 1.6 0 0 1 2.2 0l3 3a1.6 1.6 0 0 0 2.2 0l1.6-1.5 2.2 2.1" />
    </Svg>
  );
}
