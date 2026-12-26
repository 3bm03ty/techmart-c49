import { ProductCard } from "@/components/product/ProductCard";
import { productsService } from "@/services/productsService";
import React from "react";

export default async function Products() {
  const products = await productsService.getProducts();

  return (
    <div>
      <div className="container mx-auto grid grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard {...product} />
        ))}
      </div>
    </div>
  );
}
