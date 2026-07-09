import Image from "next/image";
import Link from "next/link";
import { imageForProduct } from "@/components/loyalty/loyalty-data";

type Order = {
  id: string;
  date: string;
  location: string;
  items: string[];
};

const orders: Order[] = [
  {
    id: "o1",
    date: "Today · Jul 6, 2026",
    location: "WaBa Grill — Downtown LA",
    items: ["Chicken Bowl", "Fountain Beverage"],
  },
  {
    id: "o2",
    date: "Jun 24, 2026",
    location: "WaBa Grill — Santa Monica",
    items: ["Steak Bowl", "Dumplings (5)", "Dual Protein Bowl", "Salmon Bowl"],
  },
  {
    id: "o3",
    date: "Jun 12, 2026",
    location: "WaBa Grill — Pasadena",
    items: ["Sweet & Spicy Bowl", "Fountain Beverage"],
  },
  {
    id: "o4",
    date: "Jun 1, 2026",
    location: "WaBa Grill — Long Beach",
    items: ["Chicken Bowl", "Steak Bowl", "Side Salad"],
  },
];

function Thumb({ name }: { name: string }) {
  const src = imageForProduct(name);
  return (
    <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-black/5 bg-bone">
      {src && <Image src={src} alt={name} fill className="object-cover" />}
    </span>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center py-20 text-center">
      <h2 className="font-display text-2xl uppercase text-ink">No Orders Yet</h2>
      <p className="mt-2 max-w-[320px] text-sm text-ink/60">
        When you place your first order it will appear here.
      </p>
      <Link
        href="/menu"
        className="mt-6 rounded-full bg-brand-button px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand"
      >
        Order Now
      </Link>
    </div>
  );
}

export function OrderHistory() {
  if (orders.length === 0) {
    return (
      <section className="px-5">
        <div className="mx-auto max-w-[560px]">
          <EmptyState />
        </div>
      </section>
    );
  }

  return (
    <section className="px-5 py-8 lg:py-12">
      <div className="mx-auto max-w-[560px] divide-y divide-black/10">
        {orders.map((o) => {
          const shown = o.items.slice(0, 3);
          const more = o.items.length - shown.length;
          return (
            <article key={o.id} className="py-6 first:pt-0">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg uppercase text-ink">
                    {o.date}
                  </h3>
                  <p className="mt-0.5 text-sm text-ink/60">{o.location}</p>
                </div>
                <Link
                  href="#"
                  className="shrink-0 rounded-full bg-ink px-4 py-2 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-black"
                >
                  Details
                </Link>
              </div>
              <div className="mt-4 flex items-center gap-3">
                {shown.map((name) => (
                  <Thumb key={name} name={name} />
                ))}
                {more > 0 && (
                  <span className="text-sm font-semibold text-ink/50">
                    +{more} more
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
