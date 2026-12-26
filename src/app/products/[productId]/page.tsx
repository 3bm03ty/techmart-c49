import { productsService } from "@/services/productsService";
import ProductDetails from "./ProductDetails";

type ProductDetailsProps = {
  params: Promise<{
    productId: string;
  }>;
};

export default async function page({ params }: ProductDetailsProps) {
  const { productId } = await params;

  const product = await productsService.getProductDetails(productId);
  

  return <ProductDetails product={product} />;
}
