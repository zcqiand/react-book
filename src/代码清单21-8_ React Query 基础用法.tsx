import { useQuery } from '@tanstack/react-query'

function UserList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['users'],  // 缓存 key
    queryFn: () => fetch('/api/users').then(r => r.json()),
  })

  if (isLoading) return <p>加载中...</p>
  if (error) return <p>加载失败</p>
  return <ul>{data.map(u => <li key={u.id}>{u.name}</li>)}</ul>
}