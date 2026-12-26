import { Order } from "@/services/ordersService";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { cn, formatDate, formatPrice } from "@/lib/utils";
import { CreditCard, MapPin, Wallet } from "lucide-react";
import Link from "next/link";

function StatusBadge({ active, label }: { active: boolean; label: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        active
          ? "bg-green-100 text-green-700"
          : "bg-amber-100 text-amber-700",
      )}
    >
      {label}
    </span>
  );
}

export default function OrderCard({ order }: { order: Order }) {
  const isCard = order.paymentMethodType === "card";
  const itemsCount = order.cartItems.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle className="text-lg font-semibold">Order #{order.id}</CardTitle>
        <CardDescription>
          Placed on {formatDate(order.createdAt)} · {itemsCount}{" "}
          {itemsCount === 1 ? "item" : "items"}
        </CardDescription>
        <CardAction className="flex flex-wrap justify-end gap-2">
          <StatusBadge active={order.isPaid} label={order.isPaid ? "Paid" : "Not paid"} />
          <StatusBadge
            active={order.isDelivered}
            label={order.isDelivered ? "Delivered" : "Processing"}
          />
        </CardAction>
      </CardHeader>

      <CardContent className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Order items */}
        <div className="space-y-4 lg:col-span-2">
          {order.cartItems.map((item) => (
            <div key={item._id} className="flex gap-4">
              <div className="w-16 shrink-0">
                <AspectRatio ratio={1} className="overflow-hidden rounded-md bg-muted">
                  <img
                    src={item.product.imageCover}
                    alt={item.product.title}
                    className="size-full object-cover"
                  />
                </AspectRatio>
              </div>
              <div className="flex flex-1 items-start justify-between gap-4">
                <div>
                  <Link
                    href={"/products/" + item.product._id}
                    className="line-clamp-2 font-medium hover:underline"
                  >
                    {item.product.title}
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    {item.count} × {formatPrice(item.price)}
                  </p>
                </div>
                <p className="shrink-0 font-semibold">
                  {formatPrice(item.price * item.count)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Order details */}
        <div className="h-fit space-y-4 rounded-lg border bg-muted/30 p-4">
          <div>
            <h3 className="mb-2 flex items-center gap-2 font-semibold">
              <MapPin className="size-4" /> Shipping address
            </h3>
            {order.shippingAddress ? (
              <div className="space-y-0.5 text-muted-foreground">
                <p>{order.shippingAddress.details}</p>
                <p>{order.shippingAddress.city}</p>
                <p>{order.shippingAddress.phone}</p>
              </div>
            ) : (
              <p className="text-muted-foreground">No address provided</p>
            )}
          </div>

          <Separator />

          <div>
            <h3 className="mb-2 flex items-center gap-2 font-semibold">
              {isCard ? <CreditCard className="size-4" /> : <Wallet className="size-4" />}
              Payment
            </h3>
            <p className="text-muted-foreground">
              {isCard ? "Credit card" : "Cash on delivery"}
              {order.isPaid && order.paidAt && ` · Paid ${formatDate(order.paidAt)}`}
            </p>
          </div>

          <Separator />

          <div className="space-y-1.5">
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span>{formatPrice(order.shippingPrice)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Tax</span>
              <span>{formatPrice(order.taxPrice)}</span>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="justify-between">
        <span className="font-medium text-gray-700">Total</span>
        <span className="text-xl font-bold text-green-600">
          {formatPrice(order.totalOrderPrice)}
        </span>
      </CardFooter>
    </Card>
  );
}
