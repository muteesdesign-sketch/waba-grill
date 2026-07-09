import type { Metadata } from "next";
import { Banner } from "@/components/sections/Banner";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { InteriorTitle } from "@/components/account/AccountKit";
import { OrderHistory } from "@/components/account/OrderHistory";

export const metadata: Metadata = {
  title: "Order History — WaBa Grill",
  description: "Review your past WaBa Grill orders and reorder your favorites.",
};

export default function OrderHistoryPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <Banner />
      <Nav />
      <main className="flex-1">
        <InteriorTitle title="Order History" />
        <OrderHistory />
      </main>
      <Footer />
    </div>
  );
}
