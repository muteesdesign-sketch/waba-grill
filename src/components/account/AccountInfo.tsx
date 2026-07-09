"use client";

import Link from "next/link";
import { useLoyalty } from "@/components/loyalty/LoyaltyProvider";
import { ArrowUpRight, LockIcon } from "./AccountKit";

function LockedField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-black/15 bg-bone/40 px-4 py-2.5">
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium text-ink/50">{label}</p>
        <p className="truncate text-[15px] text-ink">{value}</p>
      </div>
      <LockIcon className="h-4 w-4 shrink-0 text-ink/40" />
    </div>
  );
}

export function AccountInfo() {
  const { memberName } = useLoyalty();
  const [first = memberName, last = ""] = memberName.split(" ");

  return (
    <section className="px-5 py-10 lg:py-14">
      <div className="mx-auto max-w-[520px]">
        <div className="space-y-3">
          <LockedField label="Email Address" value="useremail@gmail.com" />
          <LockedField label="First Name" value={first} />
          <LockedField label="Last Name" value={last || "—"} />
          <LockedField label="Phone Number" value="(123)-456-7890" />
        </div>

        <p className="mt-7 text-sm font-bold leading-relaxed text-ink">
          Want to update your account details? Account information is managed
          through your loyalty dashboard. You&apos;ll be redirected to make
          changes there.
        </p>

        <Link
          href="/rewards"
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-black"
        >
          Update Account
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
