interface ButtonProps {
  label: string;           // 必选属性，不传会报 TypeScript 错误
  variant: 'primary' | 'secondary';  // 联合类型，限定为两个值之一
  disabled?: boolean;      // 可选属性，加了 ? 后不传也不会报错
  onClick: () => void;     // 函数类型的 Prop，用于事件回调
}

function Button({ label, variant, disabled = false, onClick }: ButtonProps) {
  return (
    <button
      className={`btn btn-${variant}`}
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default Button;