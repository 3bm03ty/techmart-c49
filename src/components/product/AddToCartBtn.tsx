import React, { useContext, useState } from "react";
import { Button } from "../ui/button";
import { Loader2, ShoppingCart } from "lucide-react";
import { cartService } from "@/services/cartService";
import { toast } from "../ui/toast";
import { cartContext } from "@/contexts/cartContext";

export default function AddToCartBtn({ productId }: { productId: string }) {
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const { setNumOfCartItems } = useContext(cartContext);

  async function addProductToCart() {
    setIsAddingToCart(true);
    const response = await cartService.addProductToCart(productId);
    setIsAddingToCart(false);
    toast.add({
      title: "Success",
      description: response.message,
      type: "success",
    });

    setNumOfCartItems(response.numOfCartItems);
  }

  return (
    <Button
      disabled={isAddingToCart}
      className="w-full shrink"
      onClick={addProductToCart}
    >
      {isAddingToCart ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Adding...
        </>
      ) : (
        <>
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </>
      )}
    </Button>
  );
}
