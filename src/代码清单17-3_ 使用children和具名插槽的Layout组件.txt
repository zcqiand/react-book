import { ReactNode } from 'react';

interface LayoutProps {
  header: ReactNode;   // 具名插槽：页头
  sidebar: ReactNode;  // 具名插槽：侧边栏
  children: ReactNode; // 默认插槽：主内容区
}

function Layout({ header, sidebar, children }: LayoutProps) {
  return (
    <div className="layout">
      <header className="layout-header">{header}</header>
      <div className="layout-body">
        <aside className="layout-sidebar">{sidebar}</aside>
        <main className="layout-main">{children}</main>
      </div>
    </div>
  );
}

// 调用方完全控制每个区域的内容
function App() {
  return (
    <Layout
      header={<nav><a href="/">首页</a><a href="/about">关于</a></nav>}
      sidebar={<ul><li>导航项1</li><li>导航项2</li></ul>}
    >
      <h1>页面标题</h1>
      <p>这里是主内容区域，可以放任意组件。</p>
    </Layout>
  );
}

export { Layout, App };