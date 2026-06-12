// src/components/UserDashboard.tsx
interface UserDashboardProps {
  user: {
    name: string;
    role: 'admin' | 'editor' | 'viewer';
    isVerified: boolean;
  } | null;
}

function UserDashboard({ user }: UserDashboardProps) {
  //❶ 如果 user 为 null，显示未登录提示
  if (!user) {
    return (
      <div className="not-logged-in">
        <p>请先登录以访问完整功能</p>
        <button>登录</button>
      </div>
    );
  }

  // ❷ user 存在时，根据角色准备不同的欢迎信息
  let roleDisplay: string;
  if (user.role === 'admin') {
    roleDisplay = '管理员';
  } else if (user.role === 'editor') {
    roleDisplay = '编辑';
  } else {
    roleDisplay = '访客';
  }

  // ❸ 变量存储需要条件渲染的 JSX
  const verificationBadge = user.isVerified && (
    <span className="badge-verified">已认证</span>
  );

  const adminPanel = user.role === 'admin' && (
    <div className="admin-panel">
      <h3>管理面板</h3>
      <ul>
        <li>用户管理</li>
        <li>内容审核</li>
        <li>数据统计</li>
      </ul>
    </div>
  );

  return (
    <div className="dashboard">
      <h2>
        {user.name}
        {verificationBadge}
      </h2>
      <p>角色：{roleDisplay}</p>
      {adminPanel}
    </div>
  );
}

export default UserDashboard;