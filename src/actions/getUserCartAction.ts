"use server"
import { cartService } from "@/services/cartService";

export async function getUserCart() {
    const cart = await cartService.getUserCart();
    return cart.numOfCartItems;
}