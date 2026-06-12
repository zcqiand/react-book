// src/components/UserList.tsx
import useFetch from '../hooks/useFetch';

interface User {
  id: number;
  name: string;
}

function UserList() {
  const { data: users, loading, error } = useFetch<User[]>('/api/users');

  if (loading) return <div className="skeleton" />;
  if (error) return <div className="error">加载失败</div>;

  return (
    <ul>
      {users?.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

// src/components/PostList.tsx
import useFetch from '../hooks/useFetch';

interface Post {
  id: number;
  title: string;
}

function PostList() {
  const { data: posts, loading, error } = useFetch<Post[]>('/api/posts');

  if (loading) return <div className="skeleton" />;
  if (error) return <div className="error">加载失败</div>;

  return (
    <ul>
      {posts?.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}