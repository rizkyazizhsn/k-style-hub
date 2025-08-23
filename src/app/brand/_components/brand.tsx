"use client"

import { useMemo } from "react";
import { Input } from "@/components/ui/input";
import { fetchBrands } from "@/services/brand";
import { useQuery } from "@tanstack/react-query";
import { useDataTable } from "@/hooks/use-data-table";
import DataTable from "@/components/common/data-table";
import { HEADER_TABLE_BRAND } from "@/constants/brand-constant";
import { Brand, BrandsResponse } from "@/types/brand";
import Image from "next/image";

const BrandManagement = () => {
  const {
    currentLimit,
    currentPage,
    currentSearch,
    handleChangeLimit,
    handleChangePage,
    handleChangeSearch,
  } = useDataTable();
  const {
    data: brands,
    isLoading,
  } = useQuery<BrandsResponse>({
    queryKey: ["brands", currentPage, currentLimit, currentSearch],
    queryFn: () => fetchBrands(currentPage, currentLimit, currentSearch),
  });

  const filteredData = useMemo(() => {
    return (brands?.products || []).map((brand: Brand, index: number) => {
      return [
        currentLimit * (currentPage - 1) + index + 1,
        <div key={brand.id} className="flex items-center gap-2">
          <Image
            src={brand.thumbnail as string}
            alt={brand.brand ?? brand.id.toString()}
            width={40}
            height={40}
            className="rounded"
          />
          {brand.brand ?? "-"}
        </div>,
        brand.category ?? "-",
        <div key={`desc-${brand.id}`} className="max-w-3xl truncate">
          {brand.description ?? "-"}
        </div>
      ];
    });
  }, [brands?.products, currentPage, currentLimit]);


  const totalPages = useMemo(() => {
    return brands && brands.total !== null
      ? Math.ceil(brands.total / currentLimit)
      : 0;
  }, [brands?.total, currentLimit]);

  return (
    <div className="w-full bg-white rounded-lg border p-4">
      <h1 className="text-xl font-bold">Brand Management</h1>
      <div className="flex flex-col lg:flex-row mb-4 gap-2 justify-between w-full mt-3">
        <div className="w-fit">
          <Input placeholder="Search..." onChange={(e) => handleChangeSearch(e.target.value)} />
        </div>
      </div>
      <DataTable
        header={HEADER_TABLE_BRAND}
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

export default BrandManagement;
