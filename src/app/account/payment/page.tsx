import type { Metadata } from "next";
import { Banner } from "@/components/sections/Banner";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { InteriorTitle } from "@/components/account/AccountKit";
import { PaymentMethods } from "@/components/account/PaymentMethods";

export const metadata: Metadata = {
  title: "Payment Methods — WaBa Grill",
  description: "Manage the credit cards and gift cards saved to your account.",
};

export default function PaymentMethodsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <Banner />
      <Nav />
      <main className="flex-1">
        <InteriorTitle title="Payment Methods" />
        <PaymentMethods />
      </main>
      <Footer />
    </div>
  );
}
