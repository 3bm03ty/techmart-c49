import { ordersService } from "@/services/ordersService";
import OrderCard from "./OrderCard";
import EmptyOrders from "./EmptyOrders";

export default async function Orders() {
  const orders = await ordersService.getUserOrders();

  if (!Array.isArray(orders) || orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-10">
        <EmptyOrders />
      </div>
    );
  }

  // Newest orders first
  const sortedOrders = [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mb-8 flex items-end justify-between gap-4">
        <h1 className="text-3xl font-bold">My Orders</h1>
        <p className="text-sm text-muted-foreground">
          {orders.length} {orders.length === 1 ? "order" : "orders"}
        </p>
      </div>

      <div className="space-y-6">
        {sortedOrders.map((order) => (
          <OrderCard key={order._id} order={order} />
        ))}
      </div>
    </div>
  );
}
