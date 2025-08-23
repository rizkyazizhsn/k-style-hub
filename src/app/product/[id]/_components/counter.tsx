import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Package } from "lucide-react";
import { cn } from "@/lib/utils";
import { Product } from "@/types/product";
import { formatDate } from "@/lib/utils";
import { convertIDR } from "@/lib/utils";
import { TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Counter = ({ product }: { product: Product }) => {
  const getStockStatus = (
    stock: number
  ): {
    color: "default" | "bg-green-100 text-green-600" | "destructive" | "outline";
    text: string;
  } => {
    if (stock <= 5) return { color: "destructive", text: "Low Stock" };
    if (stock <= 20) return { color: "default", text: "Medium Stock" };
    return { color: "bg-green-100 text-green-600", text: "In Stock" };
  };

  const stockStatus = getStockStatus(product?.stock ?? 0);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="py-0 shadow-none">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Current Stock</p>
              <p className="text-3xl font-bold">{product?.stock}</p>
            </div>
            <Package className="size-10 text-blue-500" />
          </div>
          <Badge className={cn("mt-2 text-xs", stockStatus.color)}>
            {stockStatus.text}
          </Badge>
        </CardContent>
      </Card>
      <Card className="py-0 shadow-none">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Average Rating</p>
              <p className="text-2xl font-bold">{product?.rating}</p>
            </div>
            <TrendingUp className="size-10 text-green-500" />
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            {product?.reviews.length} reviews
          </p>
        </CardContent>
      </Card>
      <Card className="py-0 shadow-none">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Price</p>
              <p className="text-2xl font-bold">
                {convertIDR(product?.price ?? 0)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm line-through text-muted-foreground">
                {convertIDR(product?.price ?? 0)}
              </p>
              <span className="text-xs">-{product?.discountPercentage}%</span>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="py-0 shadow-none">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Last Updated</p>
              <p className="font-semibold">
                {formatDate(product?.meta.updatedAt ?? "")}
              </p>
            </div>
            <Calendar className="size-10 text-purple-500" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Counter;
