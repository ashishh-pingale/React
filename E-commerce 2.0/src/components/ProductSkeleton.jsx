
import React from 'react'

const ProductSkeleton = () => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden animate-pulse">

      {/* Image Skeleton */}
      <div className="h-52 bg-slate-200" />

      {/* Details Skeleton */}
      <div className="p-4 space-y-4">

        {/* Product Title */}
        <div className="h-4 bg-slate-200 rounded w-3/4" />

        {/* Price & Rating */}
        <div className="flex justify-between items-center">
          <div className="h-6 bg-slate-200 rounded w-16" />
          <div className="h-4 bg-slate-200 rounded w-12" />
        </div>

        {/* Button */}
        <div className="h-10 bg-slate-200 rounded-lg w-full" />

      </div>
    </div>
  )
}

export default ProductSkeleton
