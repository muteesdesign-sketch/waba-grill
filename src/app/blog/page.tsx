import type { Metadata } from "next";
import { Banner } from "@/components/sections/Banner";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";
import { PreFooter } from "@/components/sections/PreFooter";
import { BlogLanding } from "@/components/blog/BlogLanding";

export const metadata: Metadata = {
  title: "News & Blog — WaBa Grill",
  description:
    "Fresh drops, new openings and the latest from the WaBa Grill world.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen w-full bg-white">
      <Banner />
      <Nav />
      <main>
        <BlogLanding />
      </main>
      <PreFooter />
      <Footer />
    </div>
  );
}
