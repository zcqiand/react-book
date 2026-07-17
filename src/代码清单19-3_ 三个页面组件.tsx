// src/pages/HomePage.tsx
function HomePage() {
  return (<main><h1>首页</h1><p>欢迎来到我的应用。</p></main>);
}
export default HomePage;

// src/pages/AboutPage.tsx
function AboutPage() {
  return (<main><h1>关于</h1><p>使用 React Router 7.x 构建的多页面示例。</p></main>);
}
export default AboutPage;

// src/pages/UsersPage.tsx
function UsersPage() {
  return (
    <main>
      <h1>用户列表</h1>
      <ul><li>张三</li><li>李四</li><li>王五</li></ul>
    </main>
  );
}
export default UsersPage;