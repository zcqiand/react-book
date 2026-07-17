// ── M03.F01.I01 接样单列表 ──────────────────────────────────────────
import { useEffect, useState } from 'react';

type Receipt = { id: string; sampleNo: string };

export function ReceiptList(): JSX.Element {
  const [items, setItems] = useState<Receipt[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => { setItems([]); setLoading(false); }, 300);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <p className="p-6">加载中…</p>;
  if (items.length === 0) return <p className="p-6 text-gray-500">暂无接样单</p>;
  return <ul className="p-6">{items.map((r) => <li key={r.id}>{r.sampleNo}</li>)}</ul>;
}