import { useState, memo } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

interface UserCardProps {
  user: User;
  onSelect: (id: number) => void;
}

const UserCard = memo(function UserCard({ user, onSelect }: UserCardProps) {
  console.log(`UserCard 渲染: ${user.name}`);
  return (
    <div className="border rounded p-3 mb-2">
      <p className="font-semibold">{user.name}</p>
      <p className="text-sm text-gray-500">{user.email}</p>
      <button
        className="mt-2 text-sm text-blue-600"
        onClick={() => onSelect(user.id)}
      >
        查看详情
      </button>
    </div>
  );
});

export default function UserManagementPage() {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const users: User[] = [
    { id: 1, name: "张三", email: "zhang@example.com" },
    { id: 2, name: "李四", email: "li@example.com" },
    { id: 3, name: "王五", email: "wang@example.com" },
  ];

  const filtered = users.filter((u) => u.name.includes(search));

  const handleSelect = (id: number) => {
    setSelectedId(id);
  };

  return (
    <div className="max-w-lg mx-auto p-4">
      <input
        className="border rounded px-3 py-2 w-full mb-4"
        placeholder="搜索用户..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {filtered.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          onSelect={handleSelect}
        />
      ))}
      {selectedId !== null && (
        <p className="mt-4 text-green-600">
          已选择用户 ID: {selectedId}
        </p>
      )}
    </div>
  );
}