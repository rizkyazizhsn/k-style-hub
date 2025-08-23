/**
 * @fileoverview Type Definitions for Brand
 * @module types/brand
 * @description This module defines the type `Product` which is used to represent a brand.
 * @requires module:@/constants/brand-constant
 * @requires module:@/types/product
 * @requires module:@/services/brand
 * @requires module:@/hooks/use-data-table
 * @remarks The `Product` type is used to represent a brand because the API currently does not provide a separate endpoint for brands.
 */


export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  dimensions: Dimensions;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: Review[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: Meta;
  thumbnail: string;
  images: string[];
}

export interface Dimensions {
  width: number;
  height: number;
  depth: number;
}

export interface Review {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface Meta {
  createdAt: string;
  updatedAt: string;
  barcode: string;
  qrCode: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}