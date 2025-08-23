/**
 * @fileoverview Type Definitions for Brand
 * 
 * Brand type fetched from the Product endpoint as there is no dedicated endpoint for Brand.
 * The Product endpoint is used to fetch products which includes brand information.
 *
 * @module types/brand
 * @description This module defines the type `Product` which is used to represent a brand.
 * @requires module:@/constants/brand-constant
 * @requires module:@/types/brand
 * @requires module:@/services/brand
 * @requires module:@/hooks/use-data-table
 * @remarks The `Product` type is used to represent a brand because the API currently does not provide a separate endpoint for brands.
 */


export interface Brand {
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

export interface BrandsResponse {
  products: Brand[];
  total: number;
  skip: number;
  limit: number;
}