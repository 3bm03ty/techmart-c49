"use client";

import { ProductCard } from "@/components/product/ProductCard";
import { getAllProducts } from "@/redux/slices/productsSlice";
import { appState, RootDispatch } from "@/redux/store";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Brands() {
  const { products, isLoading, isError } = useSelector(
    (state: appState) => state.products,
  );
  const dispatch = useDispatch<RootDispatch>();

  useEffect(() => {
    dispatch(getAllProducts());
  }, []);

  return (
    <div>
      <div className="container mx-auto grid grid-cols-4 gap-6">
        {products?.map((product) => (
          <ProductCard {...product} />
        ))}
      </div>
    </div>
  );
}
