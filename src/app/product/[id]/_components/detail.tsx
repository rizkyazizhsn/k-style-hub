"use client";

import { fetchProductById } from "@/services/product";
import { Product } from "@/types/product";
import { useQuery } from "@tanstack/react-query";
import ProductInformation from "./information";
import PricingInventory from "./pricing-inventory";
import Media from "./media";
import Review from "./review";
import Dimension from "./dimension";
import System from "./system";
import Counter from "./counter";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const DetailProduct = ({ id }: { id: string }) => {
  const { data: product, isLoading } = useQuery<Product>({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id),
  });

  return (
    <>
      {product && (
        <div className="w-full p-6 space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">Product Detail</h1>
            <Link href="/product">
              <Button variant="outline" className="cursor-pointer">
                <ArrowLeft className="size-4" />
                Back to Products
              </Button>
            </Link>
          </div>
          <Counter product={product} />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Main Information */}
            <div className="md:col-span-2 space-y-8">
              {/* Product Information */}
              <ProductInformation data={product} />

              {/* Pricing & Inventory */}
              <PricingInventory data={product} />

              {/* Product Media */}
              <Media data={product} />

              {/* Customer Reviews */}
              <Review data={product} />
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* Dimensions */}
              <Dimension data={product} />

              {/* System Information */}
              <System data={product} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DetailProduct;
