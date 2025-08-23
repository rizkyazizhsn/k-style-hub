/**
 * @module services/brand
 * @description This module provides functions to fetch data related to brands.
 */


import { BrandsResponse } from "@/types/brand";
import { api } from "./client";

/**
 * Fetches brands from the API based on the provided parameters.
 *
 * @param {number} page - The page number of the results.
 * @param {number} limit - The maximum number of results per page.
 * @param {string} search - The search query to filter the brands.
 * @return {Promise<BrandsResponse>} The response containing the fetched brands.
 */
export const fetchBrands = async (
  page: number,
  limit: number,
  search: string
): Promise<BrandsResponse> => {
  const skip = Math.max(0, (page - 1) * limit);
  const endpoint = search ? "/products/search" : "/products";

  const { data } = await api.get<BrandsResponse>(endpoint, {
    params: search ? { q: search, limit, skip } : { limit, skip },
  });
  return data;
};
