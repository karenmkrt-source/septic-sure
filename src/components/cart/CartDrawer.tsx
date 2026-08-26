"use client";

import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useCart } from "@/lib/cart-context";
import { formatInr } from "@/lib/format";
import { Button } from "@/components/ui/Button";

export function CartDrawer() {
  const { isDrawerOpen, closeDrawer, items, updateQuantity, removeItem, subtotal } =
    useCart();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isDrawerOpen) closeButtonRef.current?.focus();
  }, [isDrawerOpen]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeDrawer();
    }
    if (isDrawerOpen) document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button
        type="button"
        aria-label="Close cart overlay"
        onClick={closeDrawer}
        className="absolute inset-0 bg-navy-950/50 backdrop-blur-sm"
      />
      <div className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-navy-100 px-5 py-4">
          <h2 className="text-lg font-bold text-navy-900">Your Cart</h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-navy-700 hover:bg-navy-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua-600"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <ShoppingBag className="h-12 w-12 text-navy-200" aria-hidden="true" />
            <p className="text-navy-600">Your cart is empty.</p>
            <Button href="/product" onClick={closeDrawer}>
              Shop Septic Sure
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-navy-100 overflow-y-auto px-5">
              {items.map((item) => (
                <li key={item.slug} className="flex gap-4 py-5">
                  <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-water-gradient">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="text-sm font-semibold text-navy-900">{item.name}</p>
                      <p className="text-xs text-navy-500">{item.netQuantity}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-navy-200 px-2 py-1">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => updateQuantity(item.slug, item.quantity - 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-navy-700 hover:bg-navy-50"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-5 text-center text-sm font-semibold text-navy-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() => updateQuantity(item.slug, item.quantity + 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-navy-700 hover:bg-navy-50"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-navy-900">
                        {formatInr(item.unitPrice ? item.unitPrice * item.quantity : null)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${item.name} from cart`}
                    onClick={() => removeItem(item.slug)}
                    className="self-start text-navy-300 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>

            <div className="border-t border-navy-100 px-5 py-5">
              <div className="flex items-center justify-between text-base font-bold text-navy-900">
                <span>Subtotal</span>
                <span>{formatInr(subtotal || null)}</span>
              </div>
              <p className="mt-1 text-xs text-navy-500">
                Shipping and taxes calculated at checkout.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Button href="/checkout" size="lg" onClick={closeDrawer}>
                  Checkout
                </Button>
                <Button href="/cart" variant="outline" size="lg" onClick={closeDrawer}>
                  View Cart
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
