import { useState, useEffect, ReactNode } from 'react';

interface MouseTrackerProps {
  render: (position: { x: number; y: number }) => ReactNode;
}

function MouseTracker({ render }: MouseTrackerProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return render(position);
}

// 使用方式一：渲染一个跟随鼠标的圆点
function FollowDot() {
  return (
    <MouseTracker
      render={({ x, y }) => (
        <div style={{ position: 'relative', height: '100vh' }}>
          <div
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 20,
              height: 20,
              borderRadius: '50%',
              background: 'blue',
            }}
          />
        </div>
      )}
    />
  );
}

// 使用方式二：渲染鼠标坐标面板
function CoordinatePanel() {
  return (
    <MouseTracker
      render={({ x, y }) => (
        <div className="panel">
          <p>X: {x}</p>
          <p>Y: {y}</p>
        </div>
      )}
    />
  );
}

export { MouseTracker, FollowDot, CoordinatePanel };