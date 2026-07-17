// src/App.tsx
import { useState } from 'react';
import ToggleButton from './components/ToggleButton';

function App() {
  const [isLightOn, setIsLightOn] = useState(true);

  // ❶ 父组件定义"切换"的处理逻辑
  function handleToggle() {
    setIsLightOn(!isLightOn);
  }

  return (
    <div>
      <h1>灯光控制</h1>
      {/* ❷ 把状态和回调都传给子组件 */}
      <ToggleButton isOn={isLightOn} onToggle={handleToggle} />
      <p>客厅灯现在是{isLightOn ? '亮' : '灭'}的</p>
    </div>
  );
}

export default App;