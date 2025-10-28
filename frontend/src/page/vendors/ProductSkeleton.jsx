import React from "react";

const ProductSkeleton = () => {
    return (
        <div className="border rounded-xl shadow-md p-4 animate-pulse bg-white sm:w-64 ">
            {/* Image placeholder */}
            <div className="h-40 bg-gray-200 rounded-md mb-4"></div>

            {/* Text placeholders */}
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>

            {/* Button placeholder */}
            <div className="h-9 bg-gray-200 rounded w-24"></div>
        </div>
    );
};

export default ProductSkeleton;
