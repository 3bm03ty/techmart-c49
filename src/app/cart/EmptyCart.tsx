import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function EmptyCart() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-16 text-center">
      {/* Illustration */}
      <div className="mb-6 flex h-32 w-32 items-center justify-center rounded-full bg-gray-100">
        <ShoppingBag size={64} strokeWidth={1.2} className="text-gray-400" />
      </div>

      {/* Message */}
      <h2 className="mb-3 text-2xl font-bold text-gray-800 sm:text-3xl">
        Your cart is empty!
      </h2>

      <p className="mb-8 max-w-md text-gray-500">
        Looks like you haven't added anything to your cart yet. Explore our
        products and find something you love!
      </p>

      {/* Back to Shopping */}
      <Link
        href="/products"
        className="rounded-lg bg-green-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-green-700"
      >
        Start Shopping
      </Link>
    </div>
  );
}
