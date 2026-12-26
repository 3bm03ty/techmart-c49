"use client";
import { formatPrice } from "@/lib/utils";
import { Button } from "../ui/button";
import { Loader2, Minus, Plus, Trash2 } from "lucide-react";
import { AspectRatio } from "../ui/aspect-ratio";
import Link from "next/link";
import { CartProduct as CartProductI } from "@/interfaces/CartResponse";
import { useState } from "react";
import { count } from "console";

type CartProductProps = {
  item: CartProductI;
  removeProduct: (productId: string) => Promise<void>;
  updateCartProductQuantity: (
    productId: string,
    count: number,
  ) => Promise<void>;
};

export default function CartProduct({
  item,
  removeProduct,
  updateCartProductQuantity,
}: CartProductProps) {
  const [isRemoving, setIsRemoving] = useState(false);
  const [isIncreasing, setIsIncreasing] = useState(false);
  const [isDecreasing, setIsDecreasing] = useState(false);

  async function handleRemoveProduct() {
    setIsRemoving(true);

    await removeProduct(item.product._id);

    setIsRemoving(false);
  }

  async function handleUpdateProductCount(count: number) {
    if (count > item.count) {
      setIsIncreasing(true);
    } else {
      setIsDecreasing(true);
    }
    await updateCartProductQuantity(item.product._id, count);
    setIsIncreasing(false);
    setIsDecreasing(false);
  }

  return (
    <div className="flex gap-4 rounded-lg border bg-card p-4">
      <div className="w-24 shrink-0">
        <AspectRatio ratio={1} className="overflow-hidden rounded-md bg-muted">
          <img
            src={item.product.imageCover}
            alt={item.product.title}
            className="size-full object-cover"
          />
        </AspectRatio>
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <Link href={"/products/" + "id"} className="font-medium">
            {item.product.title}
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={() => handleUpdateProductCount(item.count - 1)}
            variant="outline"
            size="icon"
            className="size-8"
            disabled={isDecreasing || isIncreasing || item.count == 1}
          >
            {isDecreasing ? (
              <Loader2 className="size-3 animate-spin" />
            ) : (
              <Minus className="size-3" />
            )}
          </Button>
          <span className="w-8 text-center">{item.count}</span>
          <Button
            onClick={() => handleUpdateProductCount(item.count + 1)}
            variant="outline"
            size="icon"
            className="size-8"
            disabled={
              isIncreasing ||
              isDecreasing ||
              item.count == item.product.quantity
            }
          >
            {isIncreasing ? (
              <Loader2 className="size-3 animate-spin" />
            ) : (
              <Plus className="size-3" />
            )}
          </Button>
        </div>
      </div>

      <div className="flex flex-col items-end justify-between">
        <div className="text-right">
          <p className="font-semibold">
            {formatPrice(item.price * item.count)}
          </p>
          <p className="text-sm text-muted-foreground">
            {formatPrice(item.price)} each
          </p>
        </div>
        <Button
          onClick={handleRemoveProduct}
          variant="ghost"
          size="sm"
          className="text-muted-foreground"
          disabled={isRemoving}
        >
          {isRemoving ? (
            <Loader2 className="mr-1 size-4 animate-spin" />
          ) : (
            <Trash2 className="mr-1 size-4" />
          )}
          Remove
        </Button>
      </div>
    </div>
  );
}
