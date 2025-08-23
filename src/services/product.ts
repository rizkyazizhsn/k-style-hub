/**
 * @module services/product
 * @description This module provides functions to fetch data related to products.
 */


import { Product, ProductsResponse } from "@/types/product";
import { api } from "./client";

export const fetchProducts = async (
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

export const fetchProductById = async (id: string): Promise<Product> => {
  const { data } = await api.get<Product>(`/products/${id}`);
  return data;
};