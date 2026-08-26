"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  BadgeCheck,
  Check,
  Lock,
  PackageCheck,
  RotateCcw,
  Truck,
} from "lucide-react";
import { product, shippingInfo } from "@/data/siteContent";
import { formatInr } from "@/lib/format";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "./QuantitySelector";
import { ProductGallery } from "./ProductGallery";

export function ProductDetail() {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const router = useRouter();

  const cartItem = {
    slug: product.slug,
    name: product.shortName,
    image: product.images.front,
    unitPrice: product.price.amount,
    netQuantity: product.netQuantity,
  };

  function handleAddToCart() {
    addItem(cartItem, quantity);
  }

  function handleBuyNow() {
    addItem(cartItem, quantity);
    router.push("/checkout");
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
      <ProductGallery />

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-aqua-700">
          {product.category}
        </p>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          {product.name}
        </h1>
        <p className="mt-1 text-sm text-navy-500">{product.formula}</p>

        <div className="mt-5 flex flex-wrap items-end gap-3">
          <span className="text-3xl font-extrabold text-navy-900">
            {formatInr(product.price.amount)}
          </span>
          {product.price.mrp && product.price.mrp !== product.price.amount && (
            <span className="text-lg text-navy-400 line-through">
              {formatInr(product.price.mrp)}
            </span>
          )}
          <span className="text-xs text-navy-500">
            {product.price.taxNote} &middot; Net qty {product.netQuantity}
          </span>
        </div>

        <ul className="mt-6 space-y-2">
          {product.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2 text-sm text-navy-700">
              <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-aqua-600" aria-hidden="true" />
              {highlight}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <QuantitySelector quantity={quantity} onChange={setQuantity} />
          <div className="flex flex-1 flex-wrap gap-3">
            <Button variant="outline" size="lg" onClick={handleAddToCart} className="flex-1">
              Add to Cart
            </Button>
            <Button size="lg" onClick={handleBuyNow} className="flex-1">
              Buy Now
            </Button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-4 text-xs text-navy-500">
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-aqua-600" aria-hidden="true" /> Secure checkout
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Truck className="h-3.5 w-3.5 text-aqua-600" aria-hidden="true" /> {shippingInfo.estimate}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <PackageCheck className="h-3.5 w-3.5 text-aqua-600" aria-hidden="true" /> COD available
          </span>
          <span className="inline-flex items-center gap-1.5">
            <RotateCcw className="h-3.5 w-3.5 text-aqua-600" aria-hidden="true" />{" "}
            {shippingInfo.returnWindow}
          </span>
        </div>

        <div className="mt-8 space-y-6 border-t border-navy-100 pt-6">
          <div>
            <h2 className="flex items-center gap-2 text-sm font-bold text-navy-900">
              <BadgeCheck className="h-4 w-4 text-aqua-600" aria-hidden="true" />
              Formulation
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-navy-600">
              {product.formulationDescription}
            </p>
          </div>
          <div>
            <h2 className="text-sm font-bold text-navy-900">Storage</h2>
            <p className="mt-1.5 text-sm text-navy-600">{product.storage}</p>
          </div>
          <div>
            <h2 className="text-sm font-bold text-navy-900">Precautions</h2>
            <ul className="mt-1.5 list-inside list-disc space-y-1 text-sm text-navy-600">
              {product.precautions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold text-navy-900">Shipping & Returns</h2>
            <p className="mt-1.5 text-sm text-navy-600">
              {shippingInfo.charges} {shippingInfo.returnWindow}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
