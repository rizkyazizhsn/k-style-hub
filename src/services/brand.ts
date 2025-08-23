/**
 * @module services/brand
 * @description This module provides functions to fetch data related to brands.
 */


import { ProductsResponse } from "@/types/brand";
import { api } from "./client";

export const fetchBrands = async (
  page: number,
  limit: number,
  search: string
): Promise<ProductsResponse> => {
  const skip = Math.max(0, (page - 1) * limit);
  const endpoint = search ? "/products/search" : "/products";

  const { data } = await api.get<ProductsResponse>(endpoint, {
    params: search ? { q: search, limit, skip } : { limit, skip },
  });
  return data;
};
