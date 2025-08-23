import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import { Product } from "@/types/product";
import { Star } from "lucide-react";
import React from "react";

const Review = ({ data }: { data: Product }) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating)
            ? "fill-yellow-400 text-yellow-400"
            : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <Card className="gap-0 shadow-none">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg text-gray-900">
            Customer Reviews
          </CardTitle>
          <div className="flex items-center gap-2">
            <div className="flex">{renderStars(data?.rating ?? 0)}</div>
            <span className="text-lg font-semibold">{data?.rating}</span>
            <span className="text-sm text-gray-500">
              ({data?.reviews.length} reviews)
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data?.reviews.map((review, index) => (
            <div
              key={index}
              className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-medium text-gray-900">
                    {review.reviewerName}
                  </span>
                  <div className="flex">{renderStars(review.rating)}</div>
                  <Badge
                    variant={
                      review.rating >= 4
                        ? "default"
                        : review.rating >= 3
                        ? "secondary"
                        : "destructive"
                    }
                    className="text-xs"
                  >
                    {review.rating}/5
                  </Badge>
                </div>
                <span className="text-sm text-gray-500">
                  {formatDate(review.date)}
                </span>
              </div>
              <p className="text-gray-700 text-sm">{review.comment}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default Review;
