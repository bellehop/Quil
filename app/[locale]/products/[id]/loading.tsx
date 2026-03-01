import Skeleton from '@/app/components/Skeleton'

export default function Loading() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
        {/* Skeleton for Back Button */}
        <div className="mb-8">
          <Skeleton className="h-10 w-24 rounded-md" />
        </div>

        {/* Main Layout Grid */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 md:gap-12">
          
          {/* LEFT COLUMN (Image & Description) */}
          <div className="flex flex-col gap-8">
             {/* Image Skeleton */}
             <div className="bg-surface rounded-xl overflow-hidden border border-border">
                <Skeleton className="aspect-[4/3] w-full rounded-none" />
                <div className="p-4 border-t border-border">
                   <Skeleton className="h-6 w-1/3" />
                </div>
             </div>
             
             {/* Description Skeleton */}
             <div className="bg-surface rounded-xl p-6 border border-border space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
             </div>
          </div>

          {/* RIGHT COLUMN (Title, Size, Tabs) */}
          <div className="flex flex-col gap-8">
             {/* Title Skeleton */}
             <Skeleton className="h-10 w-3/4" />
             
             {/* Size Selector Skeleton */}
             <div className="bg-surface rounded-xl p-6 border border-border shadow-sm">
                <Skeleton className="h-8 w-1/2 mb-4" />
                <div className="flex gap-2">
                   <Skeleton className="h-10 w-20" />
                   <Skeleton className="h-10 w-20" />
                </div>
             </div>
             
             {/* Tabs Skeleton */}
             <div className="bg-surface rounded-xl p-6 border border-border shadow-sm">
                {/* Tab Headers */}
                <div className="flex gap-4 mb-6 border-b border-border pb-4">
                   <Skeleton className="h-6 w-20" />
                   <Skeleton className="h-6 w-24" />
                </div>
                {/* Tab Content */}
                <div className="space-y-4">
                   <Skeleton className="h-4 w-full" />
                   <Skeleton className="h-4 w-full" />
                   <Skeleton className="h-4 w-1/2" />
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}