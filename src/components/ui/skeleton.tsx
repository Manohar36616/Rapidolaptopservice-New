
import { cn } from "@/lib/utils"

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

// Service Card Skeleton
function ServiceCardSkeleton() {
  return (
    <div className="service-card h-full flex flex-col">
      <div className="pt-6 flex-grow">
        <Skeleton className="h-48 mb-4 rounded-lg" />
        <div className="flex justify-between items-start mb-3">
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-5 w-12 rounded-full" />
        </div>
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-2/3 mb-4" />
        <Skeleton className="h-6 w-20" />
      </div>
      <div className="pt-0 flex flex-col gap-3">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  )
}

// Professional Card Skeleton
function ProfessionalCardSkeleton() {
  return (
    <div className="text-center p-6 bg-white rounded-lg shadow-sm">
      <Skeleton className="w-20 h-20 rounded-full mx-auto mb-4" />
      <Skeleton className="h-6 w-32 mx-auto mb-2" />
      <Skeleton className="h-4 w-24 mx-auto mb-3" />
      <div className="flex justify-center mb-3">
        <Skeleton className="h-4 w-16" />
      </div>
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-3/4 mx-auto" />
    </div>
  )
}

// Testimonial Skeleton
function TestimonialSkeleton() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex items-center mb-4">
        <Skeleton className="w-12 h-12 rounded-full mr-4" />
        <div>
          <Skeleton className="h-5 w-24 mb-1" />
          <Skeleton className="h-4 w-16" />
        </div>
      </div>
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  )
}

export { Skeleton, ServiceCardSkeleton, ProfessionalCardSkeleton, TestimonialSkeleton }
