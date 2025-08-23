/**
 * @module services/product
 * @description This module provides functions to fetch data related to products.
 */


import { Product, ProductsResponse } from "@/types/product";
import { api } from "./client";


/**
 * Fetches products from the API based on the provided parameters.
 *
 * @param {number} page - The page number of the results.
 * @param {number} limit - The maximum number of results per page.
 * @param {string} search - The search query to filter the products.
 * @return {Promise<ProductsResponse>} The response containing the fetched products.
 */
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


/**
 * Fetches a product by its ID from the API.
 *
 * @param {string} id - The ID of the product.
 * @return {Promise<Product>} The response containing the fetched product.
 */
export const fetchProductById = async (id: string): Promise<Product> => {
  const { data } = await api.get<Product>(`/products/${id}`);
  return data;
};