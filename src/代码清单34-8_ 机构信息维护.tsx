// ── M01.F01.I01 机构信息维护 ────────────────────────────────────────
import { useEffect, useState } from 'react';

type Org = { name: string; address: string };

export function OrgInfoForm(): JSX.Element {
  const [org, setOrg] = useState<Org | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setOrg({ name: '', address: '' }), 300);
    return () => clearTimeout(t);
  }, []);

  if (!org) return <p className="p-6">加载中…</p>;
  return (
    <form className="space-y-4 p-6">
      <h1 className="text-xl font-semibold">机构信息</h1>
      <input
        value={org.name}
        onChange={(e) => setOrg({ ...org, name: e.target.value })}
        className="w-full rounded border px-3 py-2"
        placeholder="机构名称"
      />
      <input
        value={org.address}
        onChange={(e) => setOrg({ ...org, address: e.target.value })}
        className="w-full rounded border px-3 py-2"
        placeholder="地址"
      />
    </form>
  );
}