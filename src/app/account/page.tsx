import type { Metadata } from "next";
import { Banner } from "@/components/sections/Banner";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { AccountHub } from "@/components/account/AccountHub";

export const metadata: Metadata = {
  title: "My Account — WaBa Grill",
  description:
    "Manage your WaBa Grill account: order history, delivery addresses, payment methods and account info.",
};

export default function AccountPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <Banner />
      <Nav />
      <main className="flex-1">
        <AccountHub />
      </main>
      <Footer />
    </div>
  );
}
