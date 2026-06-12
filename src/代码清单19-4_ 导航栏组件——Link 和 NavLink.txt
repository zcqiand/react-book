// src/components/Nav.tsx
// Link：声明式导航，渲染为 <a> 标签但不触发页面刷新
// NavLink：增强版 Link，能检测当前路径是否匹配，自动添加 active 类名

import { Link, NavLink } from 'react-router';

function Nav() {
  return (
    <nav style={{ display: 'flex', gap: '1rem', padding: '1rem', borderBottom: '1px solid #ccc' }}>
      {/* NavLink 在路径匹配时自动添加 className="active" */}
      {/* style 函数写法可以精确控制激活状态的样式 */}
      <NavLink
        to="/"
        end
        style={({ isActive }) => ({
          fontWeight: isActive ? 'bold' : 'normal',
          textDecoration: isActive ? 'underline' : 'none',
        })}
      >
        首页
      </NavLink>

      <NavLink
        to="/about"
        style={({ isActive }) => ({
          fontWeight: isActive ? 'bold' : 'normal',
          textDecoration: isActive ? 'underline' : 'none',
        })}
      >
        关于
      </NavLink>

      <NavLink
        to="/users"
        style={({ isActive }) => ({
          fontWeight: isActive ? 'bold' : 'normal',
          textDecoration: isActive ? 'underline' : 'none',
        })}
      >
        用户列表
      </NavLink>

      {/* Link 是最基本的导航组件，只负责跳转，不检测激活状态 */}
      <Link to="/about">了解更多</Link>
    </nav>
  );
}

export default Nav;