import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Banner } from "@/components/sections/Banner";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { LocationDetail } from "@/components/locations/LocationDetail";
import { getLocation, locations } from "../locations-data";

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocation(slug);
  return {
    title: loc
      ? `WaBa Grill — ${loc.name}`
      : "Location — WaBa Grill",
    description: loc
      ? `Hours, address, pickup & delivery for WaBa Grill ${loc.name}. Start your order online.`
      : "WaBa Grill location details.",
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) notFound();

  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <Banner />
      <Nav />
      <main className="flex-1">
        <LocationDetail location={location} />
      </main>
      <Footer />
    </div>
  );
}
