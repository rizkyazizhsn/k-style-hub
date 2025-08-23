"use client"

import { useMemo } from "react";
import { Input } from "@/components/ui/input";
import { useQuery } from "@tanstack/react-query";
import { useDataTable } from "@/hooks/use-data-table";
import DataTable from "@/components/common/data-table";
import Image from "next/image";
import { HEADER_TABLE_PRODUCT } from "@/constants/product-constant";
import { Product, ProductsResponse } from "@/types/product";
import { fetchProducts } from "@/services/product";
import { convertIDR } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const ProductManagement = () => {
  const {
    currentLimit,
    currentPage,
    currentSearch,
    handleChangeLimit,
    handleChangePage,
    handleChangeSearch,
  } = useDataTable();
  const {
    data: products,
    isLoading,
  } = useQuery<ProductsResponse>({
    queryKey: ["products", currentPage, currentLimit, currentSearch],
    queryFn: () => fetchProducts(currentPage, currentLimit, currentSearch),
  });

  const filteredData = useMemo(() => {
    return (products?.products || []).map((product: Product, index: number) => {
      return [
        currentLimit * (currentPage - 1) + index + 1,
        <div key={product.id} className="flex items-center gap-2">
          <Image
            src={product.thumbnail as string}
            alt={product.brand ?? product.id.toString()}
            width={40}
            height={40}
            className="rounded"
          />
          {product.title ?? "-"}
        </div>,
        product.brand ?? "-",
        product.category ?? "-",
        convertIDR(product.price),
        product.stock,
        <div key={product.id}>
          <Link href={`/product/${product.id}`}>
            <Button className="cursor-pointer bg-teal-500 hover:bg-teal-600">
              Detail
            </Button>
          </Link>
        </div>
      ];
    });
  }, [products?.products, currentPage, currentLimit]);


  const totalPages = useMemo(() => {
    return products && products.total !== null
      ? Math.ceil(products.total / currentLimit)
      : 0;
  }, [products?.total, currentLimit]);

  return (
    <div className="w-full bg-white rounded-lg border p-4">
      <h1 className="text-xl font-bold">Product Management</h1>
      <div className="flex flex-col lg:flex-row mb-4 gap-2 justify-between w-full mt-3">
        <div className="w-fit">
          <Input placeholder="Search..." onChange={(e) => handleChangeSearch(e.target.value)} />
        </div>
      </div>
      <DataTable
        header={HEADER_TABLE_PRODUCT}
        data={filteredData}
        isLoading={isLoading}
        totalPages={totalPages}
        currentPage={currentPage}
        currentLimit={currentLimit}
        onChangePage={handleChangePage}
        onChangeLimit={handleChangeLimit}
      />
    </div>
  );
};

export default ProductManagement;
