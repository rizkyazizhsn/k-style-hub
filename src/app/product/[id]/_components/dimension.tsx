import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Product } from "@/types/brand";
import React from "react";

const Dimension = ({ data }: { data: Product }) => {
  return (
    <Card className="gap-0 shadow-none">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg text-gray-900">Dimensions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-3">
          <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
            <span className="text-sm font-medium text-blue-900">Width</span>
            <span className="text-lg font-bold text-blue-600">
              {data.dimensions.width} cm
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
            <span className="text-sm font-medium text-green-900">Height</span>
            <span className="text-lg font-bold text-green-600">
              {data.dimensions.height} cm
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
            <span className="text-sm font-medium text-purple-900">Depth</span>
            <span className="text-lg font-bold text-purple-600">
              {data.dimensions.depth} cm
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Dimension;
