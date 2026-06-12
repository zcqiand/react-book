// 反例：不要这样做
import { useState, useEffect } from 'react';

function MeasureBox() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    // ❶ 直接读取 DOM 的 offsetWidth，但这个时机不对
    const box = document.querySelector('.box');
    if (box) {
      setWidth(box.offsetWidth); // 此时可能还没渲染完，值不准
    }
  }, []);

  return <div className="box" style={{ width: '200px' }}>{width}</div>;
}