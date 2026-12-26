import { Product } from "@/interfaces/Product";



class ProductsService {

    #baseuRL = process.env.NEXT_PUBLIC_BASE_URL;

    async getProducts(): Promise<Product[]> {
        const response = await fetch(this.#baseuRL + "/api/v1/products")
        const ProductsResponse: { data: Product[] } = await response.json()

        return ProductsResponse.data
    }


    async getProductDetails(productId: string): Promise<Product> {
        const response = await fetch(this.#baseuRL + "/api/v1/products/" + productId)
        const ProductDetailsResponse: { data: Product } = await response.json()

        return ProductDetailsResponse.data
    }


}



export const productsService = new ProductsService()