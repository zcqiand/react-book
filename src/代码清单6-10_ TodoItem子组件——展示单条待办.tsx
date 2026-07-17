// src/components/TodoItem.tsx
interface TodoItemProps {
  text: string;
  completed: boolean;
  onToggle: () => void;
}

function TodoItem({ text, completed, onToggle }: TodoItemProps) {
  return (
    <li>
      <span style={{ textDecoration: completed ? 'line-through' : 'none' }}>
        {text}
      </span>
      <button onClick={onToggle}>
        {completed ? '撤销' : '完成'}
      </button>
    </li>
  );
}

export default TodoItem;