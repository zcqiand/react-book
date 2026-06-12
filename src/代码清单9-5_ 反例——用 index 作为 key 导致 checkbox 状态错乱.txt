// src/components/BadIndexKeyList.tsx
import { useState } from 'react';

interface Task {
  id: string;
  text: string;
  done: boolean;
}

function BadIndexKeyList() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 't1', text: '任务一：写代码', done: false },
    { id: 't2', text: '任务二：写测试', done: false },
    { id: 't3', text: '任务三：改 bug', done: false },
  ]);

  function handleDelete(index: number) {
    setTasks(tasks.filter((_, i) => i !== index));
  }

  return (
    <div>
      <h2>任务列表（用 index 作为 key）</h2>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            <input type="checkbox" />
            <span>{task.text}</span>
            <button onClick={() => handleDelete(index)}>删除</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BadIndexKeyList;