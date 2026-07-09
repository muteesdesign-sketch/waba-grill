"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLoyalty } from "@/components/loyalty/LoyaltyProvider";
import {
  BagIcon,
  CardIcon,
  ChevronRight,
  PinIcon,
  SignOutIcon,
  UserIcon,
} from "./AccountKit";

const links = [
  { label: "Order History", href: "/account/orders", Icon: BagIcon },
  { label: "Delivery Addresses", href: "#", Icon: PinIcon },
  { label: "Payment Methods", href: "/account/payment", Icon: CardIcon },
  { label: "Account Info", href: "/account/info", Icon: UserIcon },
];

export function AccountHub() {
  const { memberName, setEnrolled } = useLoyalty();
  const router = useRouter();
  const firstName = memberName.split(" ")[0];

  const signOut = () => {
    setEnrolled(false);
    router.push("/");
  };

  return (
    <section className="px-5 py-12 lg:py-16">
      <div className="mx-auto max-w-[620px]">
        <h1 className="text-center font-display text-[40px] uppercase leading-[0.95] text-ink lg:text-[52px]">
          Welcome back,
          <br />
          {firstName}
        </h1>

        <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
          {links.map(({ label, href, Icon }) => (
            <Link
              key={label}
              href={href}
              className="group flex items-center gap-4 py-5 transition-colors hover:bg-bone/60"
            >
              <Icon className="h-5 w-5 shrink-0 text-ink" />
              <span className="flex-1 text-[15px] font-semibold text-ink">
                {label}
              </span>
              <ChevronRight className="h-4 w-4 text-ink/40 transition-colors group-hover:text-brand-accent" />
            </Link>
          ))}
          <button
            type="button"
            onClick={signOut}
            className="group flex w-full items-center gap-4 py-5 text-left transition-colors hover:bg-bone/60"
          >
            <SignOutIcon className="h-5 w-5 shrink-0 text-ink" />
            <span className="flex-1 text-[15px] font-semibold text-ink">
              Sign Out
            </span>
            <ChevronRight className="h-4 w-4 text-ink/40 transition-colors group-hover:text-brand-accent" />
          </button>
        </div>
      </div>
    </section>
  );
}
