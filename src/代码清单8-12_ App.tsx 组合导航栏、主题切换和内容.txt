// src/App.tsx
import Navbar from './components/Navbar';
import ThemeToggle from './components/ThemeToggle';
import Card from './components/Card';
import ProductGrid from './components/ProductGrid';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      {/* 导航栏 */}
      <Navbar />

      {/* 顶部工具栏：包含主题切换 */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* 主内容区 */}
      <main className="pt-6">
        {/* 用户卡片区 */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card title="王五" description="全栈工程师，5年经验" />
            <Card title="赵六" description="专注于 React 和 TypeScript" />
            <Card title="孙七" description="前端架构师" />
          </div>
        </section>

        {/* 产品网格 */}
        <ProductGrid />
      </main>
    </div>
  );
}

export default App;