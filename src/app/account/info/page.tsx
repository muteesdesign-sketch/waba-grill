import type { Metadata } from "next";
import { Banner } from "@/components/sections/Banner";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { InteriorTitle } from "@/components/account/AccountKit";
import { AccountInfo } from "@/components/account/AccountInfo";

export const metadata: Metadata = {
  title: "Account Info — WaBa Grill",
  description: "View your WaBa Grill account details.",
};

export default function AccountInfoPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <Banner />
      <Nav />
      <main className="flex-1">
        <InteriorTitle title="Account Info" />
        <AccountInfo />
      </main>
      <Footer />
    </div>
  );
}
