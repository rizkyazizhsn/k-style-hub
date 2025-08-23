import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Product } from "@/types/product";
import { AlertTriangle } from "lucide-react";

const PricingInventory = ({ data }: { data: Product }) => {
  const getStockStatus = (
    stock: number
  ): {
    color: "default" | "secondary" | "destructive" | "outline";
    text: string;
  } => {
    if (stock <= 5) return { color: "destructive", text: "Low Stock" };
    if (stock <= 20) return { color: "default", text: "Medium Stock" };
    return { color: "secondary", text: "In Stock" };
  };

  const stockStatus = getStockStatus(data.stock ?? 0);
  return (
    <Card className="gap-0 shadow-none">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg text-gray-900">
          Pricing & Inventory
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">
                Pricing Details
              </label>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Base Price</span>
                  <span className="text-lg font-semibold">
                    ${data.price?.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                  <span className="text-sm text-red-700">Discount</span>
                  <span className="text-lg font-semibold text-red-600">
                    {data.discountPercentage}%
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border-2 border-green-200">
                  <span className="text-sm text-green-700 font-medium">
                    Final Price
                  </span>
                  <span className="text-xl font-bold text-green-600">
                    ${data.price?.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">
                Stock Information
              </label>
              <div className="p-4 bg-gray-50 rounded-lg border">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-600">Current Stock</span>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-gray-900">
                      {data.stock}
                    </span>
                    <Badge variant={stockStatus.color} className="text-xs">
                      {stockStatus.text}
                    </Badge>
                  </div>
                </div>
                {data.stock && data.stock <= 5 && (
                  <div className="flex items-center gap-2 p-2 bg-yellow-100 rounded text-yellow-800 text-sm">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Low stock alert - Reorder recommended</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <Separator />

        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-3">
            Business Policies
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium text-gray-900 mb-1">Return Policy</h4>
              <p className="text-sm text-gray-600">{data.returnPolicy}</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium text-gray-900 mb-1">Warranty</h4>
              <p className="text-sm text-gray-600">
                {data.warrantyInformation}
              </p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium text-gray-900 mb-1">Shipping</h4>
              <p className="text-sm text-gray-600">
                {data.shippingInformation}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PricingInventory;
