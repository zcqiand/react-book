interface InputProps {
  label: string;
  placeholder?: string;
  ref?: React.Ref<HTMLInputElement>;
}

function Input({ label, placeholder, ref }: InputProps) {
  return (
    <div>
      <label>{label}</label>
      <input ref={ref} placeholder={placeholder} />
    </div>
  );
}

export default Input;