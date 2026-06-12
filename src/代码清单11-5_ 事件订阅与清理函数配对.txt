// src/components/WindowSize.tsx
import { useEffect, useState } from 'react';

function WindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    // ❶ Setup：注册事件监听
    function handleResize() {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener('resize', handleResize);

    // ❷ Teardown：取消订阅
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []); // 空数组：只注册一次，组件卸载时清理

  return (
    <div>
      <p>窗口尺寸：{size.width} x {size.height}</p>
    </div>
  );
}

export default WindowSize;