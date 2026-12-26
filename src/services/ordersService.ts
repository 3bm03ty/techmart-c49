import { CartProduct } from "@/interfaces/CartResponse";
import { ShippingAddress } from "@/interfaces/ShippingAddress";
import { jwtDecode } from "jwt-decode";
import { getServerSession } from "next-auth";
import { headers } from "next/headers";
import { authOptions } from "@/lib/auth";


export interface CreateOrderResponse {
    status: string;
    session: {
        url: string;
        success_url: string;
        cancel_url: string;
    };
}

export interface Order {
    shippingAddress: ShippingAddress;
    taxPrice: number;
    shippingPrice: number;
    totalOrderPrice: number;
    paymentMethodType: string;
    isPaid: boolean;
    isDelivered: boolean;
    _id: string;
    user: User;
    cartItems: CartProduct[];
    paidAt: Date;
    createdAt: Date;
    updatedAt: Date;
    id: number;
    __v: number;
}

export interface User {
    _id: string;
    name: string;
    email: string;
    phone: string;
}


class OrdersService {

    #baseuRL = process.env.NEXT_PUBLIC_BASE_URL;

    async createOrder(cartId: string, shippingAddress: ShippingAddress): Promise<CreateOrderResponse> {
        const session = await getServerSession(authOptions)

        // Send the shopper back to whichever site they checked out from
        const requestHeaders = await headers()
        const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host")
        const protocol = requestHeaders.get("x-forwarded-proto") ?? "http"
        const returnUrl = encodeURIComponent(`${protocol}://${host}`)

        const response = await fetch(this.#baseuRL + "/api/v1/orders/checkout-session/" + cartId + "?url=" + returnUrl, {
            method: "post",
            body: JSON.stringify({
                shippingAddress
            }),
            headers: {
                token: session?.user.token ?? "",
                "content-type": "application/json"
            }
        })

        const orderResponse = await response.json()

        return orderResponse;
    }

    async getUserOrders(): Promise<Order[]> {
        const session = await getServerSession(authOptions)
        // console.log(session?.user.token);
        if (session?.user.token) {
            const { id: userId } = jwtDecode<{ id: string }>(session?.user.token ?? "")
            const response = await fetch(this.#baseuRL + "/api/v1/orders/user/" + userId, {
                // cache: "force-cache"
                next: {
                    revalidate: 60
                }
            })
            const userOrdersResponse = await response.json()
            return userOrdersResponse;
        } else {
            return []
        }
    }


}


export const ordersService = new OrdersService()