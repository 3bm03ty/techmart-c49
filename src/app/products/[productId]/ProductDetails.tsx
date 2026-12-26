"use client";

import { useState } from "react";
import Image from "next/image";

// Import your Product interface
import type { Product } from "@/interfaces/Product";
import AddToCartBtn from "@/components/product/AddToCartBtn";

export default function ProductDetails({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(product.imageCover);

  if (!product) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-xl font-semibold">Product not found</p>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        {/* Product Images */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100">
            <img
              src={selectedImage}
              alt={product.title}
              //   fill
              //   priority
              className="object-contain p-6"
              //   sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="mt-4 flex gap-3 overflow-x-auto">
            {[product.imageCover, ...product.images].map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(image)}
                className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 ${
                  selectedImage === image
                    ? "border-green-600"
                    : "border-gray-200"
                }`}
              >
                <img
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                  //   fill
                  className="object-contain p-2"
                  //   sizes="80px"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Information */}
        <div className="flex flex-col md:col-span-2">
          <p className="text-sm font-medium text-green-600">
            {product.category.name}
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            {product.title}
          </h1>

          <div className="mt-4 flex items-center gap-2">
            <span className="text-yellow-500">★</span>
            <span className="font-semibold">{product.ratingsAverage}</span>
            <span className="text-sm text-gray-500">
              ({product.ratingsQuantity} reviews)
            </span>
          </div>

          <p className="mt-6 text-3xl font-bold text-green-600">
            {product.price} EGP
          </p>

          <p className="mt-6 leading-7 text-gray-600 whitespace-pre-line">
            {product.description}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <span className="font-semibold">Brand:</span>
            <span className="text-gray-600">{product.brand.name}</span>
          </div>

          <div className="mt-3">
            {product.quantity > 0 ? (
              <span className="text-sm font-medium text-green-600">
                In Stock ({product.quantity} available)
              </span>
            ) : (
              <span className="text-sm font-medium text-red-600">
                Out of Stock
              </span>
            )}
          </div>

          {/* Add to Cart */}
          {/* <button className="mt-8 rounded-xl bg-green-600 px-8 py-4 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400">
            Add To Cart
          </button> */}
          <AddToCartBtn productId={product._id} />
        </div>
      </div>
    </main>
  );
}
