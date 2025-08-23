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
import { ArrowLeft, PackageOpen } from "lucide-react";
import LoadingProductDetail from "./loading-product-detail";

const DetailProduct = ({ id }: { id: string }) => {
  const { data: product, isLoading } = useQuery<Product>({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id),
  });

  return (
    <>
      <div className="w-full p-6">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">
            Product Detail
          </h1>
          <Link href="/product">
            <Button variant="outline" className="cursor-pointer">
              <ArrowLeft className="size-4" />
              Back to Products
            </Button>
          </Link>
        </div>
        {!isLoading && product ? (
          <div className="w-full space-y-4">
            <Counter data={product} />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Main Information */}
              <div className="md:col-span-2 space-y-8">
                {/* Product Information */}
                <ProductInformation data={product} />

                {/* Pricing & Inventory */}
                <PricingInventory data={product} />
              </div>

              {/* Right Column - Sidebar */}
              <div className="space-y-6">
                {/* Product Media */}
                <Media data={product} />

                {/* Customer Reviews */}

                <Review data={product} />
                {/* Dimensions */}
                <Dimension data={product} />

                {/* System Information */}
                <System data={product} />
              </div>
            </div>
          </div>
        ) : (
          <LoadingProductDetail />
        )}
        {!isLoading && !product && (
          <div className="w-full flex items-center justify-center h-[calc(100vh-16rem)]">
            <div className="flex flex-col items-center gap-2 text-gray-600">
              <PackageOpen className="size-20" />
              <p className="text-lg font-semibold">Product not found</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default DetailProduct;
