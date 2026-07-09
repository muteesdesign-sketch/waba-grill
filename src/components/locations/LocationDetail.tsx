"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { distressStyle } from "@/lib/distress";
import { useCart } from "@/components/cart/CartProvider";
import {
  DAY_ABBR,
  STATE_NAMES,
  to12h,
  toMinutes,
  locations,
  type Location,
} from "@/app/locations/locations-data";

/* ---- Icons --------------------------------------------------------------- */
type IP = { className?: string };
function PhoneIcon({ className = "h-5 w-5" }: IP) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M5 4h3l1.5 4L7.5 9.5a12 12 0 0 0 7 7L16 14.5 20 16v3a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function CarIcon({ className = "h-5 w-5" }: IP) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M5 16v2M19 16v2M4 16h16M6 16l1-5h10l1 5M3 16h18v-2l-1-1-1-4a2 2 0 0 0-2-1.5H8A2 2 0 0 0 6 6L5 10 4 11v3z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function TrayIcon({ className = "h-5 w-5" }: IP) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M3 15h18M4 15a8 8 0 0 1 16 0M12 7v-.5M12 4.5a1 1 0 1 0 0-.001M4 19h16"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function BriefcaseIcon({ className = "h-5 w-5" }: IP) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <rect
        x="3.5"
        y="7.5"
        width="17"
        height="12"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3.5 12h17"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}
function PinIcon({ className = "h-5 w-5" }: IP) {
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
const ExtLink = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-3.5 w-3.5">
    <path
      d="M7 17L17 7M8 7h9v9"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ---- Gallery ------------------------------------------------------------- */
function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  const go = (n: number) => setI((n + images.length) % images.length);
  return (
    <div className="relative h-full min-h-[280px] w-full overflow-hidden bg-ink lg:min-h-[420px]">
      {images.map((src, idx) => (
        <Image
          key={src + idx}
          src={src}
          alt={alt}
          fill
          priority={idx === 0}
          className={`object-cover transition-opacity duration-500 ${
            idx === i ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => go(i - 1)}
            className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur transition-colors hover:bg-black/70"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => go(i + 1)}
            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur transition-colors hover:bg-black/70"
          >
            ›
          </button>
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Photo ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                  idx === i ? "bg-white" : "bg-white/45 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ---- Info block ---------------------------------------------------------- */
function InfoBlock({
  icon,
  title,
  href,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  href?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 text-ink">
        <span className="text-brand-accent">{icon}</span>
        <h3 className="font-display text-lg uppercase">{title}</h3>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} (opens in a new tab)`}
            className="text-brand-accent"
          >
            <ExtLink />
          </a>
        )}
      </div>
      <div className="mt-1 text-[15px] leading-relaxed text-ink/70">
        {children}
      </div>
    </div>
  );
}

export function LocationDetail({ location }: { location: Location }) {
  const cart = useCart();
  const router = useRouter();

  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);

  const [warn, setWarn] = useState<{ prevName: string } | null>(null);

  const fullAddress = `${location.street}, ${location.city}, ${location.state} ${location.zip}`;
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `WaBa Grill ${fullAddress}`,
  )}`;
  const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(
    `WaBa Grill ${fullAddress}`,
  )}&z=15&output=embed`;
  const deliveryAvailable =
    location.services.delivery && !location.services.deliveryNote;

  const status = useMemo(() => {
    if (location.closedNote)
      return { open: false, reason: location.closedNote } as const;
    if (!now) return { open: false, reason: "" } as const;
    const dow = now.getDay();
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const today = location.hours[dow];
    if (today) {
      const o = toMinutes(today.open);
      const c = toMinutes(today.close);
      if (nowMin >= o && nowMin < c)
        return { open: true, reason: `Open until ${to12h(today.close)}` } as const;
      if (nowMin < o)
        return {
          open: false,
          reason: `Opens today at ${to12h(today.open)}`,
        } as const;
    }
    for (let k = 1; k <= 7; k++) {
      const d = (dow + k) % 7;
      const h = location.hours[d];
      if (h)
        return {
          open: false,
          reason: `Opens ${k === 1 ? "tomorrow" : DAY_ABBR[d]} at ${to12h(h.open)}`,
        } as const;
    }
    return { open: false, reason: "Closed" } as const;
  }, [now, location]);

  const proceed = () => {
    try {
      localStorage.setItem("waba_location", location.slug);
    } catch {
      /* ignore */
    }
    router.push("/menu");
  };
  const startOrder = () => {
    if (!status.open) return;
    let prev: string | null = null;
    try {
      prev = localStorage.getItem("waba_location");
    } catch {
      /* ignore */
    }
    if (prev && prev !== location.slug && cart.count > 0) {
      const prevLoc = locations.find((l) => l.slug === prev);
      setWarn({ prevName: prevLoc?.name ?? "another store" });
      return;
    }
    proceed();
  };
  const confirmSwitch = () => {
    cart.setItems(() => []);
    setWarn(null);
    proceed();
  };

  const stateName = STATE_NAMES[location.state] ?? location.state;

  return (
    <>
      {/* Hero: gallery + panel */}
      <section className="lg:grid lg:grid-cols-2">
        <Gallery images={location.images} alt={`WaBa Grill ${location.name}`} />
        <div className="relative flex flex-col justify-center bg-bone px-6 py-10 lg:px-12 lg:py-14">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-ink px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
            <span
              className={`h-2 w-2 rounded-full ${
                status.open ? "bg-emerald-400" : "bg-white/50"
              }`}
            />
            {now || location.closedNote
              ? status.open
                ? "Open"
                : "Closed"
              : "—"}
          </span>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-ink/60">
            Bowls, plates &amp; more in
          </p>
          <h1
            className="mt-1 font-display text-[44px] uppercase leading-[0.9] text-ink lg:text-[64px]"
            style={distressStyle}
          >
            {location.city}, {location.state}
          </h1>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={startOrder}
              disabled={!status.open}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-button px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand disabled:cursor-not-allowed disabled:bg-ink/15 disabled:text-ink/40"
            >
              Order Now <ExtLink />
            </button>
            <Link
              href="/#catering"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:bg-ink hover:text-white"
            >
              Order Catering <ExtLink />
            </Link>
          </div>
          {!status.open && (
            <p className="mt-3 text-sm font-semibold text-brand-accent">
              {status.reason || "This store is currently closed."}
            </p>
          )}
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="border-b border-black/10">
        <div className="mx-auto max-w-[1180px] px-6 py-3 text-sm lg:px-10">
          <Link href="/locations" className="text-brand-accent hover:underline">
            All Locations
          </Link>
          <span className="mx-2 text-ink/40">/</span>
          <Link href="/locations" className="text-brand-accent hover:underline">
            {stateName}
          </Link>
          <span className="mx-2 text-ink/40">/</span>
          <span className="text-ink/60">{location.street}</span>
        </div>
      </div>

      {/* Location info */}
      <section className="px-6 py-12 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-[1180px]">
          <h2 className="font-display text-3xl uppercase text-ink lg:text-4xl">
            Location Info
          </h2>

          <div className="mt-8 grid gap-10 lg:grid-cols-3">
            {/* Col 1 — name/address + map */}
            <div>
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold leading-snug text-brand-accent hover:underline"
              >
                WaBa Grill
                <br />
                {location.street}
                <br />
                {location.city}, {location.state} {location.zip}
              </a>
              <div className="mt-4 overflow-hidden rounded-2xl border border-black/10">
                <iframe
                  title={`Map of WaBa Grill ${location.name}`}
                  src={mapEmbed}
                  loading="lazy"
                  className="h-[240px] w-full"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Col 2 — phone / parking / catering */}
            <div className="space-y-6">
              <InfoBlock icon={<PhoneIcon />} title="Phone">
                <a href={`tel:${location.phone.replace(/[^\d+]/g, "")}`} className="hover:underline">
                  {location.phone}
                </a>
              </InfoBlock>
              <InfoBlock icon={<CarIcon />} title="Parking">
                {location.parking}
              </InfoBlock>
              <InfoBlock icon={<TrayIcon />} title="Catering" href="/#catering">
                {location.catering}
              </InfoBlock>
              <InfoBlock
                icon={<BriefcaseIcon />}
                title="EZ Catering"
                href="/#catering"
              >
                {location.catering}
              </InfoBlock>
            </div>

            {/* Col 3 — hours */}
            <div>
              <div className="rounded-2xl bg-bone p-6">
                <h3 className="font-display text-2xl uppercase text-ink">Hours</h3>
                <ul className="mt-4 space-y-2.5">
                  {location.hours.map((h, idx) => {
                    const isToday = now?.getDay() === idx;
                    return (
                      <li key={idx} className="flex items-center gap-3 text-sm">
                        <span
                          className={`flex h-7 w-12 shrink-0 items-center justify-center rounded-md text-[11px] font-bold uppercase tracking-wide ${
                            isToday
                              ? "bg-brand-button text-white"
                              : "bg-ink text-white"
                          }`}
                        >
                          {DAY_ABBR[idx]}
                        </span>
                        <span
                          className={
                            isToday ? "font-bold text-ink" : "text-ink/80"
                          }
                        >
                          {h
                            ? `${to12h(h.open)} - ${to12h(h.close)}`
                            : "Closed"}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
              {/* Services quick note */}
              <p className="mt-4 text-sm text-ink/70">
                <span className="font-semibold text-ink">Pickup</span> available
                ·{" "}
                <span className="font-semibold text-ink">Delivery</span>{" "}
                {deliveryAvailable
                  ? "available"
                  : location.services.delivery
                    ? "temporarily paused"
                    : "not offered"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* We are hiring */}
      <section className="relative overflow-hidden">
        <Image
          src="/images/community.png"
          alt=""
          width={1600}
          height={600}
          aria-hidden
          className="h-[360px] w-full object-cover lg:h-[420px]"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0">
          <div className="mx-auto flex h-full max-w-[1180px] items-center px-6 lg:px-10">
            <div className="max-w-[420px] rounded-2xl bg-brand p-8 text-white shadow-xl lg:p-10">
              <h2 className="font-display text-3xl uppercase leading-none lg:text-4xl">
                We are hiring!
              </h2>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-white/90">
                Good vibes. Great food. Even better crew.
              </p>
              <Link
                href="#"
                className="mt-5 inline-flex rounded-full bg-white px-7 py-3 text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:bg-bone"
              >
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Switch-location warning */}
      {warn && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close"
            onClick={() => setWarn(null)}
            className="absolute inset-0 bg-black/50"
          />
          <div className="relative w-full max-w-[460px] rounded-2xl bg-white p-6 shadow-2xl lg:p-7">
            <h3 className="font-display text-2xl uppercase text-ink">
              Switch store?
            </h3>
            <p className="mt-2 text-sm text-ink/70">
              Your cart has items from{" "}
              <span className="font-semibold text-ink">{warn.prevName}</span>.
              Starting an order at{" "}
              <span className="font-semibold text-ink">{location.name}</span>{" "}
              will clear those {cart.count} item
              {cart.count === 1 ? "" : "s"}.
            </p>
            <div className="mt-6 flex items-center justify-end gap-4">
              <button
                type="button"
                onClick={() => setWarn(null)}
                className="text-sm font-bold uppercase tracking-wide text-ink hover:text-ink/70"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmSwitch}
                className="rounded-full bg-brand-accent px-6 py-2.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:brightness-110"
              >
                Clear cart &amp; continue
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
