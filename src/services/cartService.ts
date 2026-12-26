import { CartResponse } from "@/interfaces/CartResponse";
import { Product } from "@/interfaces/Product";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";



class CartService {

    #baseuRL = process.env.NEXT_PUBLIC_BASE_URL;
    #token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMWQ5Mjk0NDMyNDI0MDAxMmNmYjcwNyIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzk3MTAwMTkxLCJleHAiOjE4MDQ4NzYxOTF9.ZnYQtc3_qrQpcFljwYwGvz6J0jIyNNqguZvtTsS-3WE"



    async addProductToCart(productId: string): Promise<CartResponse> {
        const response = await fetch(this.#baseuRL + "/api/v2/cart", {
            method: "post",
            body: JSON.stringify({
                productId
            }),
            headers: {
                token: this.#token,
                "Content-Type": "application/json"
            }
        })

        const addToCartResponse = await response.json()

        return addToCartResponse;

    }

    async getUserCart(): Promise<CartResponse> {
        const session = await getServerSession(authOptions)
        const response = await fetch(this.#baseuRL + "/api/v1/cart", {
            headers: {
                token: session?.user.token ?? ""
            }
        })
        const cartResponse = await response.json()

        return cartResponse
    }

    async clearUserCart(): Promise<CartResponse> {
        const response = await fetch(this.#baseuRL + "/api/v2/cart", {
            method: "delete",
            headers: {
                token: this.#token
            }
        })

        const cartResponse = await response.json()
        return cartResponse
    }

    async removeSpecificCartItem(productId: string): Promise<CartResponse> {
        const response = await fetch(this.#baseuRL + "/api/v1/cart/" + productId, {
            method: "delete",
            headers: {
                token: this.#token
            }
        })

        const cartResponse = await response.json()
        return cartResponse
    }


    async updateCartProductQuantity(productId: string, count: number): Promise<CartResponse> {
        const response = await fetch(this.#baseuRL + "/api/v2/cart/" + productId, {
            method: "put",
            headers: {
                token: this.#token,
                "content-type": "application/json"
            },
            body: JSON.stringify({
                count
            })
        })

        const cartResponse = await response.json()

        return cartResponse;
    }


}



export const cartService = new CartService()