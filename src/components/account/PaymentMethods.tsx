"use client";

import { useState } from "react";
import { CardBrand, GiftIcon } from "./AccountKit";

type Card = {
  id: string;
  brand: "visa" | "mastercard" | "amex";
  last4: string;
};
type GiftCard = { id: string; last4: string; balance: number };

const initialCards: Card[] = [
  { id: "c1", brand: "visa", last4: "6650" },
  { id: "c2", brand: "mastercard", last4: "6650" },
  { id: "c3", brand: "amex", last4: "6650" },
];
const initialGiftCards: GiftCard[] = [{ id: "g1", last4: "000", balance: 50 }];

const brandName = { visa: "Visa", mastercard: "Mastercard", amex: "Amex" };

export function PaymentMethods() {
  const [cards, setCards] = useState(initialCards);
  const [giftCards] = useState(initialGiftCards);
  const [pending, setPending] = useState<Card | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const confirmRemove = () => {
    if (!pending) return;
    setCards((cs) => cs.filter((c) => c.id !== pending.id));
    setToast("Payment method removed");
    setPending(null);
    window.setTimeout(() => setToast(null), 2600);
  };

  return (
    <section className="px-5 py-10 lg:py-14">
      <div className="mx-auto max-w-[520px]">
        {/* Credit cards */}
        <h2 className="font-display text-xl uppercase text-ink">Credit Cards</h2>
        <div className="mt-4 divide-y divide-black/5">
          {cards.length === 0 ? (
            <p className="py-4 text-sm text-ink/60">No cards saved.</p>
          ) : (
            cards.map((c) => (
              <div key={c.id} className="flex items-center gap-4 py-3.5">
                <CardBrand brand={c.brand} />
                <span aria-hidden className="text-ink/25">
                  —
                </span>
                <span className="flex-1 text-[15px] font-bold text-ink">
                  x{c.last4}
                </span>
                <button
                  type="button"
                  onClick={() => setPending(c)}
                  className="text-xs font-bold uppercase tracking-wide text-brand-accent transition-opacity hover:opacity-70"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {/* Gift cards */}
        <h2 className="mt-8 font-display text-xl uppercase text-ink">
          Gift Cards
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-ink/60">
          Stored gift cards are no longer stored when their balance reaches
          $0.00
        </p>
        <div className="mt-4 divide-y divide-black/5">
          {giftCards.map((g) => (
            <div key={g.id} className="flex items-center gap-4 py-3.5">
              <span className="flex h-8 w-12 shrink-0 items-center justify-center rounded-md border border-black/10 bg-white text-ink/70">
                <GiftIcon className="h-4 w-4" />
              </span>
              <span aria-hidden className="text-ink/25">
                —
              </span>
              <div className="min-w-0">
                <p className="text-[15px] font-bold leading-tight text-ink">
                  x{g.last4}
                </p>
                <p className="text-xs text-ink/60">
                  Balance: ${g.balance.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Remove confirmation dialog */}
      {pending && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close"
            onClick={() => setPending(null)}
            className="absolute inset-0 bg-black/50"
          />
          <div className="relative w-full max-w-[460px] rounded-2xl bg-white p-6 shadow-2xl lg:p-7">
            <button
              type="button"
              onClick={() => setPending(null)}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-bone text-ink hover:bg-black/10"
            >
              ✕
            </button>
            <h3 className="font-display text-2xl uppercase text-ink">
              Remove Card
            </h3>
            <p className="mt-2 text-sm text-ink/70">
              Are you sure you want to remove your {brandName[pending.brand]}{" "}
              ending in {pending.last4}?
            </p>
            <div className="mt-6 flex items-center justify-end gap-4">
              <button
                type="button"
                onClick={() => setPending(null)}
                className="text-sm font-bold uppercase tracking-wide text-ink hover:text-ink/70"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmRemove}
                className="rounded-full bg-brand-accent px-6 py-2.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:brightness-110"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-lg">
          {toast}
        </div>
      )}
    </section>
  );
}
