import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Banner } from "@/components/sections/Banner";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { distressStyle } from "@/lib/distress";
import { locations } from "./locations-data";

export const metadata: Metadata = {
  title: "Locations — WaBa Grill",
  description:
    "Find a WaBa Grill near you. Check hours, pickup and delivery availability, and start your order.",
};

export default function LocationsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <Banner />
      <Nav />
      <main className="flex-1">
        <section className="px-6 py-12 lg:px-10 lg:py-16">
          <div className="mx-auto max-w-[1180px]">
            <p className="text-center font-script text-[30px] leading-none text-brand lg:text-[38px]">
              Find your grill
            </p>
            <h1
              className="mt-1 text-center font-display text-[44px] uppercase leading-[0.9] text-ink lg:text-[64px]"
              style={distressStyle}
            >
              Locations
            </h1>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {locations.map((l) => (
                <Link
                  key={l.slug}
                  href={`/locations/${l.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-bone">
                    <Image
                      src={l.images[0]}
                      alt={l.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink">
                      {l.services.pickup && "Pickup"}
                      {l.services.pickup &&
                        l.services.delivery &&
                        !l.services.deliveryNote &&
                        " · Delivery"}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-display text-2xl uppercase text-ink">
                      {l.name}
                    </h2>
                    <p className="mt-1 text-sm text-ink/70">
                      {l.street}, {l.city}, {l.state} {l.zip}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold uppercase tracking-wide text-brand-accent">
                      View store
                      <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
