// ── M05.F01.I01 汇总表 ─────────────────────────────────────────────
import { useEffect, useState } from 'react';

type Summary = { total: number; pending: number };

export function SummaryPage(): JSX.Element {
  const [data, setData] = useState<Summary | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setData({ total: 0, pending: 0 }), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="p-6">
      <h1 className="text-xl font-semibold">数据汇总</h1>
      <p className="mt-2 text-gray-500">总单数：{data?.total ?? '-'}，待处理：{data?.pending ?? '-'}</p>
    </section>
  );
}