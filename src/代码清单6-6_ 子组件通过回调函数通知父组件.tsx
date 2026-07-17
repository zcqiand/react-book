// src/components/ToggleButton.tsx
interface ToggleButtonProps {
  isOn: boolean;
  onToggle: () => void;    // 回调函数：通知父组件"被点击了"
}

function ToggleButton({ isOn, onToggle }: ToggleButtonProps) {
  return (
    <button onClick={onToggle}>
      当前状态：{isOn ? '开' : '关'}
    </button>
  );
}

export default ToggleButton;