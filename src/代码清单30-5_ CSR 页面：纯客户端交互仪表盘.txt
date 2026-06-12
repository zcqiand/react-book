// app/admin/page.tsx
"use client";

import { useState, useEffect } from "react";

interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  revenue: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    setLoading(true);
    fetch("https://api.example.com/admin/stats")
      .then((res) => res.json())
      .then((data: DashboardStats) => {
        setStats(data);
        setLoading(false);
      });
  }, [refreshCount]);

  if (loading) {
    return <p>加载中...</p>;
  }

  if (!stats) {
    return <p>获取数据失败</p>;
  }

  return (
    <main>
      <h1>管理后台</h1>
      <button onClick={() => setRefreshCount((c) => c + 1)}>
        刷新数据
      </button>
      <div>
        <p>总用户数：{stats.totalUsers}</p>
        <p>活跃用户：{stats.activeUsers}</p>
        <p>总收入：¥{stats.revenue}</p>
      </div>
    </main>
  );
}