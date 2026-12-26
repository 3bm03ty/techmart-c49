"use server"

import { ShippingAddress } from "@/interfaces/ShippingAddress";
import { ordersService } from "@/services/ordersService";



export async function createOrderAction(cartId: string, shippingAddress: ShippingAddress) {
    const response = await ordersService.createOrder(cartId, shippingAddress);
    return response;
}