"use client";

import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatInr } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal, isHydrated } = useCart();

  if (isHydrated && items.length === 0) {
    return (
      <Container className="flex flex-col items-center gap-4 py-24 text-center">
        <ShoppingBag className="h-14 w-14 text-navy-200" aria-hidden="true" />
        <h1 className="text-2xl font-bold text-navy-900">Your cart is empty</h1>
        <p className="max-w-sm text-navy-600">
          Add Septic Sure to your cart to keep your septic system on a regular
          maintenance routine.
        </p>
        <Button href="/product" size="lg">
          Shop Septic Sure
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-12 sm:py-16">
      <h1 className="text-3xl font-extrabold text-navy-900">Your Cart</h1>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3">
        <ul className="divide-y divide-navy-100 lg:col-span-2">
          {items.map((item) => (
            <li key={item.slug} className="flex gap-4 py-6">
              <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl bg-water-gradient">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="96px"
                  className="object-contain p-2"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <p className="font-semibold text-navy-900">{item.name}</p>
                  <p className="text-sm text-navy-500">{item.netQuantity}</p>
                  <p className="mt-1 text-sm font-semibold text-navy-700">
                    {formatInr(item.unitPrice)}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 rounded-full border border-navy-200 px-3 py-1.5">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => updateQuantity(item.slug, item.quantity - 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-navy-50"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="w-6 text-center font-semibold">{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => updateQuantity(item.slug, item.quantity + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-navy-50"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-400 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    Remove
                  </button>
                </div>
              </div>
              <span className="text-right font-bold text-navy-900">
                {formatInr(item.unitPrice ? item.unitPrice * item.quantity : null)}
              </span>
            </li>
          ))}
        </ul>

        <div className="h-fit rounded-3xl border border-navy-100 bg-navy-50/40 p-6">
          <h2 className="text-lg font-bold text-navy-900">Order Summary</h2>
          <div className="mt-4 flex items-center justify-between text-sm text-navy-600">
            <span>Subtotal</span>
            <span>{formatInr(subtotal || null)}</span>
          </div>
          <div className="mt-1 flex items-center justify-between text-sm text-navy-600">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-navy-200 pt-4 text-base font-bold text-navy-900">
            <span>Total</span>
            <span>{formatInr(subtotal || null)}</span>
          </div>
          <Button href="/checkout" size="lg" className="mt-6 w-full">
            Proceed to Checkout
          </Button>
        </div>
      </div>
    </Container>
  );
}
