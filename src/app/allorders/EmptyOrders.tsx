import { PackageOpen } from "lucide-react";
import Link from "next/link";

export default function EmptyOrders() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-6 flex h-32 w-32 items-center justify-center rounded-full bg-gray-100">
        <PackageOpen size={64} strokeWidth={1.2} className="text-gray-400" />
      </div>

      <h2 className="mb-3 text-2xl font-bold text-gray-800 sm:text-3xl">
        No orders yet
      </h2>

      <p className="mb-8 max-w-md text-gray-500">
        You haven&apos;t placed any orders yet. Once you check out, your orders
        will show up here.
      </p>

      <Link
        href="/products"
        className="rounded-lg bg-green-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-green-700"
      >
        Start Shopping
      </Link>
    </div>
  );
}
