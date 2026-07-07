import type { ReactNode } from 'react';

interface LayoutProps {
  header: ReactNode;     // 具名插槽：顶部导航
  children: ReactNode;   // 默认插槽：主内容区
}

function Layout({ header, children }: LayoutProps) {
  return (
    <div className="layout">
      <header className="layout-header">
        {header}
      </header>
      <main className="layout-main">
        {children}
      </main>
    </div>
  );
}

export default Layout;