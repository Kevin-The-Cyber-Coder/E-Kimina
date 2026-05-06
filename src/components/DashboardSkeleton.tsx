import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

interface DashboardSkeletonProps {
  statCount?: number;
  showChart?: boolean;
  showLists?: boolean;
}

export function DashboardSkeleton({ statCount = 4, showChart = true, showLists = true }: DashboardSkeletonProps) {
  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="space-y-3">
        <Skeleton className="h-7 sm:h-9 w-48 sm:w-64" />
        <Skeleton className="h-4 w-full max-w-md" />
        <Skeleton className="h-5 w-20" />
      </div>

      {/* Stat Cards */}
      <div className={`grid grid-cols-2 ${statCount >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-3 sm:gap-4`}>
        {Array.from({ length: statCount }).map((_, i) => (
          <Card key={i} variant="stat">
            <CardContent className="p-3 sm:p-4 lg:p-6">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-2 flex-1 min-w-0">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-6 sm:h-7 w-24" />
                  <Skeleton className="h-3 w-20" />
                </div>
                <Skeleton className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex-shrink-0" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart */}
      {showChart && (
        <Card variant="elevated">
          <CardContent className="p-4 sm:p-6 space-y-4">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-48 sm:h-64 w-full" />
          </CardContent>
        </Card>
      )}

      {/* Lists */}
      {showLists && (
        <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
          {[0, 1].map((col) => (
            <Card key={col} variant="elevated">
              <CardContent className="p-4 sm:p-6 space-y-4">
                <Skeleton className="h-5 w-36" />
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <Skeleton className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex-shrink-0" />
                      <div className="space-y-2 flex-1 min-w-0">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-20" />
                      </div>
                    </div>
                    <div className="space-y-2 text-right">
                      <Skeleton className="h-4 w-20 ml-auto" />
                      <Skeleton className="h-4 w-14 ml-auto" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
