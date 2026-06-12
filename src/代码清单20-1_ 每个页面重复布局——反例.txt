// src/pages/DashboardPage.tsx（反例）
// 问题：导航栏和侧边栏在每个页面组件中重复，修改一处需要改三个文件

import Nav from '../components/Nav';
import Sidebar from '../components/Sidebar';

function DashboardPage() {
  return (
    <div>
      <Nav />
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <main><h1>仪表盘</h1><p>数据概览区域</p></main>
      </div>
    </div>
  );
}
export default DashboardPage;

// src/pages/UsersPage.tsx（反例）
// 和 DashboardPage 完全相同的布局外壳，只是 main 内部不同

import Nav from '../components/Nav';
import Sidebar from '../components/Sidebar';

function UsersPage() {
  return (
    <div>
      <Nav />
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <main><h1>用户管理</h1><p>用户列表区域</p></main>
      </div>
    </div>
  );
}
export default UsersPage;