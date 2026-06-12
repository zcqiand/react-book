// NamedChart.tsx
export function NamedChart() {
  return <div>图表内容</div>;
}

// 在路由配置中使用时，需要中转
const NamedChart = lazy(() =>
  import("./components/NamedChart").then((mod) => ({
    default: mod.NamedChart,
  }))
);