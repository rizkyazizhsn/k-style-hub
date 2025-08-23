import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Product } from "@/types/product";
import { formatDate } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

const System = ({ data }: { data: Product }) => {
  return (
    <Card className="gap-0 shadow-none">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg text-gray-900">
          System Information
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Created
          </label>
          <p className="text-sm font-medium text-gray-900 mt-1">
            {formatDate(data?.meta.createdAt ?? "")}
          </p>
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Last Modified
          </label>
          <p className="text-sm font-medium text-gray-900 mt-1">
            {formatDate(data?.meta.updatedAt ?? "")}
          </p>
        </div>
        <Separator />
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            QR Code
          </label>
          <p className="text-xs text-gray-600 font-mono mt-1 break-all">
            {data?.meta.qrCode}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default System;
