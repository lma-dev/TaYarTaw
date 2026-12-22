type Props = { className?: string };

export function LotusIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 64 56" className={className} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M32 43C18 31 12 28 3 28C5 42 16 49 32 43Z" fill="#91a67b" stroke="#526744" />
      <path d="M32 43C46 31 52 28 61 28C59 42 48 49 32 43Z" fill="#91a67b" stroke="#526744" />
      <path d="M32 43C16 41 8 31 8 15C20 17 29 25 32 43Z" fill="#d88b9b" stroke="#92565f" />
      <path d="M32 43C48 41 56 31 56 15C44 17 35 25 32 43Z" fill="#d88b9b" stroke="#92565f" />
      <path d="M32 43C18 33 22 18 32 7C42 18 46 33 32 43Z" fill="#f2bdc6" stroke="#92565f" />
      <path d="M19 51Q32 55 45 51" fill="none" stroke="#526744" />
    </svg>
  );
}
