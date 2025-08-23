import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Product } from "@/types/product";
import Image from "next/image";
import React from "react";

const Media = ({ data }: { data: Product }) => {
  return (
    <Card className="gap-0 shadow-none">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg text-gray-900">Product Media</CardTitle>
      </CardHeader>
      <CardContent>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-3">
            Images ({data.images.length})
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {data.images.map((image, index) => (
              <div key={index} className="relative group">
                <Image
                  src={image}
                  alt={`Product image ${index + 1}`}
                  width={200}
                  height={200}
                  className="w-full h-32 object-cover rounded-lg border-2 border-gray-200 group-hover:border-blue-300 transition-colors"
                />
                <div className="absolute top-2 right-2">
                  <Badge className="text-xs bg-black/70 text-white">
                    #{index + 1}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Media;
