import { Suspense, lazy } from "react";

const HeavyChart = lazy(() => import("./components/HeavyChart"));

function ChartFallback() {
  return (
    <div className="animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-1/3 mb-4" />
      <div className="h-64 bg-gray-100 rounded" />
    </div>
  );
}

export default function AnalyticsPage() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">数据分析</h1>
      <Suspense fallback={<ChartFallback />}>
        <HeavyChart />
      </Suspense>
    </div>
  );
}