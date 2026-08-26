'use client';

type Props = {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
  label?: string;
};

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  size = 'md',
  label = 'Quantity',
}: Props) {
  const dim = size === 'sm' ? 'h-9 w-9 text-base' : 'h-11 w-11 text-lg';
  const box = size === 'sm' ? 'text-sm w-8' : 'text-base w-10';

  return (
    <div
      className="inline-flex items-center rounded-lg border border-line bg-white"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={`${dim} grid place-items-center rounded-full text-muted transition hover:text-brand disabled:opacity-30`}
      >
        −
      </button>
      <span className={`${box} price text-center tabular-nums`} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={`${dim} grid place-items-center rounded-full text-muted transition hover:text-brand disabled:opacity-30`}
      >
        +
      </button>
    </div>
  );
}
