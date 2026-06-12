// src/components/GoodIdKeyList.tsx
import { useState } from 'react';

interface Task {
  id: string; // ❶ 唯一标识字段，用作 key
  text: string;
  done: boolean;
}

function GoodIdKeyList() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 't1', text: '任务一：写代码', done: false },
    { id: 't2', text: '任务二：写测试', done: false },
    { id: 't3', text: '任务三：改 bug', done: false },
  ]);

  //❷ 删除时按 id过滤，不再依赖 index
  function handleDelete(id: string) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  // ❸ 用 task.id 作为 key
  return (
    <div>
      <h2>任务列表（用 id 作为 key）</h2>
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <input type="checkbox" />
            <span>{task.text}</span>
            <button onClick={() => handleDelete(task.id)}>删除</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GoodIdKeyList;