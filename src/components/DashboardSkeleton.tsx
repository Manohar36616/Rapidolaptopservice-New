import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardSkeleton() {
    return (
        <div className="container mx-auto px-4 pt-24 pb-12 max-w-4xl space-y-8 animate-in fade-in duration-700">
            <Skeleton className="h-10 w-48 mb-8 bg-slate-200" />

            {/* Active Booking Skeleton */}
            <Card className="border-slate-100 shadow-lg overflow-hidden mb-12">
                <CardHeader className="bg-slate-50 p-6 border-b">
                    <div className="flex justify-between items-center">
                        <div className="space-y-2">
                            <Skeleton className="h-6 w-32 bg-slate-200" />
                            <Skeleton className="h-4 w-48 bg-slate-100" />
                        </div>
                        <Skeleton className="h-8 w-24 rounded-full bg-slate-200" />
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="p-8 space-y-4">
                        <div className="flex justify-between items-center gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="flex flex-col items-center gap-2 flex-1">
                                    <Skeleton className="h-8 w-8 rounded-full bg-slate-100" />
                                    <Skeleton className="h-2 w-16 bg-slate-100" />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="grid md:grid-cols-3 divide-x border-t">
                        <div className="p-6 space-y-4">
                            <Skeleton className="h-4 w-20 bg-slate-200" />
                            <div className="flex gap-3">
                                <Skeleton className="h-12 w-12 rounded-full bg-slate-100" />
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-24 bg-slate-100" />
                                    <Skeleton className="h-3 w-16 bg-slate-50" />
                                </div>
                            </div>
                        </div>
                        <div className="p-6 space-y-3">
                            <Skeleton className="h-4 w-20 bg-slate-200" />
                            <Skeleton className="h-4 w-full bg-slate-50" />
                            <Skeleton className="h-4 w-3/4 bg-slate-50" />
                            <Skeleton className="h-4 w-1/2 bg-slate-50" />
                        </div>
                        <div className="p-6 flex flex-col justify-between items-end gap-4">
                            <div className="text-right space-y-2">
                                <Skeleton className="h-3 w-24 bg-slate-100 ml-auto" />
                                <Skeleton className="h-8 w-32 bg-slate-200" />
                            </div>
                            <Skeleton className="h-9 w-full bg-slate-100" />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Past Bookings Skeleton */}
            <div className="space-y-4">
                <Skeleton className="h-8 w-40 mb-6 bg-slate-200" />
                {[1, 2].map((i) => (
                    <div key={i} className="border rounded-xl p-4 flex justify-between items-center bg-white shadow-sm">
                        <div className="flex gap-4 items-center">
                            <Skeleton className="h-10 w-10 rounded-lg bg-slate-100" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-32 bg-slate-200" />
                                <Skeleton className="h-3 w-24 bg-slate-100" />
                            </div>
                        </div>
                        <div className="space-y-2 flex flex-col items-end">
                            <Skeleton className="h-4 w-16 bg-slate-200" />
                            <Skeleton className="h-5 w-20 rounded-full bg-slate-100" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
