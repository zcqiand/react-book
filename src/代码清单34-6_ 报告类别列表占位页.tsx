// ── M04.F01.I01 报告类别列表 ────────────────────────────────────────
import { useEffect, useState } from 'react';

type Category = { id: string; name: string };

export function ReportCategoryList(): JSX.Element {
  const [items, setItems] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => { setItems([]); setLoading(false); }, 300);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <p className="p-6">加载中…</p>;
  if (items.length === 0) return <p className="p-6 text-gray-500">暂无报告类别</p>;
  return <ul className="p-6">{items.map((c) => <li key={c.id}>{c.name}</li>)}</ul>;
}