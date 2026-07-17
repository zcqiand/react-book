// src/components/Navbar.tsx
import { useState } from 'react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo 区域 */}
          <div className="flex items-center">
            <span className="text-xl font-bold text-blue-600">MyApp</span>
          </div>

          {/* 桌面端导航链接（md 及以上显示） */}
          <div className="hidden md:flex items-center gap-6">
            <a href="/" className="text-gray-700 hover:text-blue-600 font-medium">首页</a>
            <a href="/about" className="text-gray-700 hover:text-blue-600 font-medium">关于</a>
            <a href="/products" className="text-gray-700 hover:text-blue-600 font-medium">产品</a>
            <a href="/contact" className="text-gray-700 hover:text-blue-600 font-medium">联系</a>
          </div>

          {/* 移动端菜单按钮（仅在小屏幕显示） */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-500 hover:text-gray-700 p-2 rounded-md"
              aria-label="切换菜单"
            >
              {isOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 移动端下拉菜单（isOpen 为 true 时显示） */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100">
          <div className="px-4 py-3 space-y-2">
            <a href="/" className="block text-gray-700 hover:text-blue-600 font-medium py-2">首页</a>
            <a href="/about" className="block text-gray-700 hover:text-blue-600 font-medium py-2">关于</a>
            <a href="/products" className="block text-gray-700 hover:text-blue-600 font-medium py-2">产品</a>
            <a href="/contact" className="block text-gray-700 hover:text-blue-600 font-medium py-2">联系</a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;