import { cartService } from "@/services/cartService";
import Cart from "./Cart";

export default async function page() {
  const cart = await cartService.getUserCart();

  return (
    <div className="container mx-auto px-4 py-10">
      <Cart cart={cart} />
    </div>
  );
}
