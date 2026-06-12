// src/components/TodoList.tsx
import { useState } from 'react';
import type { Todo, TodoListProps, FilterStatus } from '../types/todo';

function TodoList({ initialTodos = [], onTodoAdd, onTodoToggle, onTodoDelete }: TodoListProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Todo['priority']>('medium');
  const [filter, setFilter] = useState<FilterStatus>('all');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (title.trim() === '') return;
    onTodoAdd(title.trim(), priority);
    setTitle('');
  };

  const filteredTodos = initialTodos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.currentTarget.value)}
          placeholder="输入待办事项..."
        />
        <select
          value={priority}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setPriority(e.currentTarget.value as Todo['priority'])}
        >
          <option value="low">低</option>
          <option value="medium">中</option>
          <option value="high">高</option>
        </select>
        <button type="submit">添加</button>
      </form>

      <div>
        {(['all', 'active', 'completed'] as const).map((status) => (
          <button key={status} onClick={() => setFilter(status)}>
            {status === 'all' ? '全部' : status === 'active' ? '未完成' : '已完成'}
          </button>
        ))}
      </div>

      <ul>
        {filteredTodos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onTodoToggle(todo.id)}
            />
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
              {todo.title}
            </span>
            <button onClick={() => onTodoDelete(todo.id)}>删除</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;