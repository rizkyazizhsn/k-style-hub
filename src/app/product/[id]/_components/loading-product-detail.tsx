import { Skeleton } from '@/components/ui/skeleton'
import React from 'react'

const LoadingProductDetail = () => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Skeleton className='bg-gray-200 h-28 rounded-lg' />
        <Skeleton className='bg-gray-200 h-28 rounded-lg' />
        <Skeleton className='bg-gray-200 h-28 rounded-lg' />
        <Skeleton className='bg-gray-200 h-28 rounded-lg' />
      </div>
      <div className='space-y-4'>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
          <div className='md:col-span-2 space-y-8'>
            <Skeleton className='bg-gray-200 h-96 rounded-lg' />
          </div>
          <div className="space-y-6">
            <Skeleton className='bg-gray-200 h-52 rounded-lg' />
            <Skeleton className='bg-gray-200 h-38 rounded-lg' />
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoadingProductDetail