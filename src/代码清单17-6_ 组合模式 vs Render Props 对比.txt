// ===== 组合模式：传入静态内容 =====
interface TooltipProps {
  content: ReactNode;  // 静态内容，不需要组件内部状态
  children: ReactNode;
}

function Tooltip({ content, children }: TooltipProps) {
  const [visible, setVisible] = useState(false);
  return (
    <div onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)}>
      {children}
      {visible && <div className="tooltip">{content}</div>}
    </div>
  );
}

// 使用：content 是固定的字符串，不需要知道 visible 的值
<Tooltip content="这是提示文本"><button>悬停我</button></Tooltip>

// ===== Render Props：传入函数，接收组件内部状态 =====
interface ToggleProps {
  render: (state: { on: boolean; toggle: () => void }) => ReactNode;
}

function Toggle({ render }: ToggleProps) {
  const [on, setOn] = useState(false);
  const toggle = () => setOn((prev) => !prev);
  return <>{render({ on, toggle })}</>;
}

// 使用：渲染内容取决于组件内部的 on 状态
<Toggle
  render={({ on, toggle }) => (
    <div>
      <button onClick={toggle}>{on ? '关闭' : '开启'}</button>
      {on && <p>内容已展开</p>}
    </div>
  )}
/>