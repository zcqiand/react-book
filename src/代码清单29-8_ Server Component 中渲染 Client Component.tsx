// app/users/components/UserList.tsx
import UserCard from "./UserCard";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface UserListProps {
  users: User[];
}

// Server Component：只负责遍历数据并渲染 Client Component
export default function UserList({ users }: UserListProps) {
  return (
    <div>
      {users.map((user) => (
        <UserCard
          key={user.id}
          id={user.id}
          name={user.name}
          email={user.email}
          role={user.role}
        />
      ))}
    </div>
  );
}