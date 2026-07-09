import Link from "next/link";

/* ---- Icons (stroke, inherit color) --------------------------------------- */
type IconProps = { className?: string };
const base = "h-[18px] w-[18px]";

export function BagIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M6 8h12l-1 12H7L6 8zM9 8V6a3 3 0 0 1 6 0v2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PinIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function CardIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <rect
        x="3"
        y="5.5"
        width="18"
        height="13"
        rx="2.4"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M3 10h18" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function UserIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="9.5" r="2.6" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M6.5 18.5c1-2.4 3-3.6 5.5-3.6s4.5 1.2 5.5 3.6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SignOutIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M15 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 8l4 4-4 4M9 12h13"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GiftIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M4 11h16v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8zM3 8h18v3H3V8zM12 8v12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12 8S10.5 4 8.5 4 6 6 8 8h4zM12 8s1.5-4 3.5-4S18 6 16 8h-4z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LockIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <rect
        x="5"
        y="10.5"
        width="14"
        height="9"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M8 10.5V8a4 4 0 0 1 8 0v2.5"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export function ChevronRight({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M9 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpRight({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M7 17L17 7M8 7h9v9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---- Interior page title (back chevron + centered title) ----------------- */
export function InteriorTitle({
  title,
  back = "/account",
}: {
  title: string;
  back?: string;
}) {
  return (
    <div className="border-b border-black/10">
      <div className="relative mx-auto flex max-w-[1280px] items-center px-5 py-5 lg:px-10">
        <Link
          href={back}
          aria-label="Back to account"
          className="absolute left-5 flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-bone lg:left-10"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-5 w-5">
            <path
              d="M15 6l-6 6 6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
        <h1 className="mx-auto font-display text-2xl uppercase tracking-tight text-ink lg:text-3xl">
          {title}
        </h1>
      </div>
    </div>
  );
}

/* ---- Card brand mark ------------------------------------------------------ */
export function CardBrand({ brand }: { brand: "visa" | "mastercard" | "amex" }) {
  const shell =
    "flex h-8 w-12 shrink-0 items-center justify-center rounded-md border border-black/10";
  if (brand === "visa") {
    return (
      <span className={`${shell} bg-white`}>
        <span className="font-display text-[13px] italic tracking-tight text-[#1a1f71]">
          VISA
        </span>
      </span>
    );
  }
  if (brand === "amex") {
    return (
      <span className={`${shell} border-transparent bg-[#1174c4]`}>
        <span className="text-[9px] font-black tracking-tight text-white">
          AMEX
        </span>
      </span>
    );
  }
  // mastercard
  return (
    <span className={`${shell} bg-white`}>
      <span className="relative flex items-center">
        <span className="h-4 w-4 rounded-full bg-[#eb001b]" />
        <span className="-ml-1.5 h-4 w-4 rounded-full bg-[#f79e1b]/90 mix-blend-multiply" />
      </span>
    </span>
  );
}
