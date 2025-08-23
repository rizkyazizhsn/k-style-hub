import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Product } from "@/types/product";
import React from "react";

const ProductInformation = ({ data }: { data: Product }) => {
  return (
    <Card className="gap-0 shadow-none">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg text-gray-900">
          Product Information
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">
                Product Title
              </label>
              <div className="p-3 bg-gray-50 rounded-lg border">
                <p className="text-gray-900">{data.title}</p>
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">
                Category & Brand
              </label>
              <div className="flex gap-3">
                <Badge variant="outline" className="capitalize px-3 py-1">
                  {data.category}
                </Badge>
                <Badge variant="secondary" className="px-3 py-1">
                  {data.brand}
                </Badge>
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">
                Tags
              </label>
              <div className="flex flex-wrap gap-2">
                {data.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">
                Identifiers
              </label>
              <div className="space-y-2">
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="text-sm text-gray-600">SKU</span>
                  <span className="font-mono text-sm">{data.sku}</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="text-sm text-gray-600">Barcode</span>
                  <span className="font-mono text-sm">
                    {data.meta.barcode}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">
                Physical Properties
              </label>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-center p-3 bg-gray-50 rounded border">
                  <p className="text-lg font-semibold text-gray-900">
                    {data.weight}
                  </p>
                  <p className="text-xs text-gray-500">kg</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded border">
                  <p className="text-lg font-semibold text-gray-900">
                    {data.minimumOrderQuantity}
                  </p>
                  <p className="text-xs text-gray-500">min. order</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator />

        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-2">
            Description
          </label>
          <div className="p-4 bg-gray-50 rounded-lg border">
            <p className="text-gray-700 leading-relaxed">
              {data.description}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductInformation;
