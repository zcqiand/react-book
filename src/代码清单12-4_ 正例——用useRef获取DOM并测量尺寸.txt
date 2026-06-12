// src/components/MeasureBox.tsx
import { useRef, useEffect, useState } from 'react';

function MeasureBox() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    // ❶ 组件渲染完成后，读取 ref 指向的 DOM 元素的尺寸
    if (boxRef.current) {
      setWidth(boxRef.current.offsetWidth);
    }
  }, []);

  return (
    <div>
      <div ref={boxRef} style={{ width: '200px', padding: '16px', border: '1px solid #ccc' }}>
        测量这个盒子
      </div>
      <p>盒子宽度：{width}px</p>
    </div>
  );
}

export default MeasureBox;