// src/components/TodoList.tsx
import { useState } from 'react';
import TodoItem from './TodoItem';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: '学习 Props 传递', completed: false },
    { id: 2, text: '练习回调函数通信', completed: false },
  ]);
  const [inputValue, setInputValue] = useState('');

  function handleToggle(id: number) {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }

  function handleAdd() {
    if (inputValue.trim() === '') return;

    setTodos([...todos, {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
    }]);
    setInputValue('');
  }

  return (
    <div>
      <h2>待办事项</h2>
      <ul>
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            text={todo.text}
            completed={todo.completed}
            onToggle={() => handleToggle(todo.id)}
          />
        ))}
      </ul>
      <div>
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="输入新的待办事项"
        />
        <button onClick={handleAdd}>添加</button>
      </div>
    </div>
  );
}

export default TodoList;