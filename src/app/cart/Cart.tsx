"use client";
import CartProduct from "@/components/product/CartProduct";
import { CartResponse } from "@/interfaces/CartResponse";
import EmptyCart from "./EmptyCart";
import { Button } from "@/components/ui/button";
import { cartService } from "@/services/cartService";
import { useContext, useState } from "react";
import { toast } from "@/components/ui/toast";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { cartContext } from "@/contexts/cartContext";

export default function Cart({ cart }: { cart: CartResponse }) {
  const [innerCart, setInnerCart] = useState<CartResponse>(cart);
  const [isClearing, setIsClearing] = useState(false);
  const router = useRouter();
  const { setNumOfCartItems } = useContext(cartContext);

  async function clearCart() {
    setIsClearing(true);
    const response = await cartService.clearUserCart();
    // console.log(response);
    setIsClearing(false);
    setInnerCart(response);
    toast.add({
      title: "Success",
      description: "Cart cleared successfully",
      type: "success",
    });
    setNumOfCartItems(response.numOfCartItems);
  }

  async function removeProduct(productId: string) {
    const response = await cartService.removeSpecificCartItem(productId);
    setInnerCart(response);
    setNumOfCartItems(response.numOfCartItems);
  }

  async function updateCartProductQuantity(productId: string, count: number) {
    const response = await cartService.updateCartProductQuantity(
      productId,
      count,
    );

    setInnerCart(response);
  }

  if (innerCart.numOfCartItems == 0) {
    return <EmptyCart />;
  }

  return (
    <>
      <h1 className="mb-8 text-3xl font-bold">
        Shopping Cart {innerCart.cartId}
      </h1>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Cart Products */}
        <div className="space-y-5 lg:col-span-2">
          {innerCart.data.products.map((item) => (
            <CartProduct
              removeProduct={removeProduct}
              item={item}
              updateCartProductQuantity={updateCartProductQuantity}
            />
          ))}
          <Button disabled={isClearing} onClick={clearCart}>
            {isClearing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}{" "}
            Clear Cart
          </Button>
        </div>

        {/* Cart Summary */}
        <div className="h-fit rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-bold text-gray-800">
            Order Summary
          </h2>

          <div className="flex items-center justify-between border-b border-gray-200 pb-4">
            <span className="text-gray-600">Total Items</span>
            <span className="font-semibold">{innerCart.numOfCartItems}</span>
          </div>

          <div className="flex items-center justify-between py-5">
            <span className="font-medium text-gray-700">Total Price</span>
            <span className="text-2xl font-bold text-green-600">
              {innerCart.data.totalCartPrice} EGP
            </span>
          </div>

          <Button
            onClick={() => router.push("/address/" + innerCart.cartId)}
            className="w-full p-4"
          >
            Checkout
          </Button>
        </div>
      </div>
    </>
  );
}
