// src/components/UserList.tsx
interface User {
  id: string;
  name: string;
  email: string;
  department: string;
}

interface UserListProps {
  users: User[];
}

function UserList({ users }: UserListProps) {
  return (
    <div className="user-list">
      <h2>用户列表</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <div className="user-name">{user.name}</div>
            <div className="user-email">{user.email}</div>
            <div className="user-dept">{user.department}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;