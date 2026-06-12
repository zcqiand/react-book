// src/components/TaskManager.tsx
import { useState } from 'react';

interface Task {
  id: string;
  text: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
}

function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 'task-1', text: '完成项目文档', priority: 'high', completed: false },
    { id: 'task-2', text: '回复邮件', priority: 'medium', completed: false },
    { id: 'task-3', text: '整理会议记录', priority: 'low', completed: true },
    { id: 'task-4', text: '提交代码 review', priority: 'high', completed: false },
  ]);
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [filterCompleted, setFilterCompleted] = useState<'all' | 'active' | 'done'>('all');

  // 添加任务
  function handleAddTask() {
    if (newTaskText.trim() === '') return;

    const newTask: Task = {
      id: `task-${Date.now()}`,
      text: newTaskText.trim(),
      priority: newTaskPriority,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setNewTaskText('');
  }

  // 删除任务
  function handleDeleteTask(id: string) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  // 切换完成状态
  function handleToggleTask(id: string) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }

  // 过滤任务
  const filteredTasks = tasks.filter(task => {
    if (filterCompleted === 'active') return !task.completed;
    if (filterCompleted === 'done') return task.completed;
    return true;
  });

  // 统计
  const activeCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="task-manager">
      <h2>任务管理</h2>

      {/* 添加任务表单 */}
      <div className="add-task-form">
        <input
          type="text"
          placeholder="输入新任务..."
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
        />
        <select
          value={newTaskPriority}
          onChange={(e) => setNewTaskPriority(e.target.value as Task['priority'])}
        >
          <option value="high">高优先级</option>
          <option value="medium">中优先级</option>
          <option value="low">低优先级</option>
        </select>
        <button onClick={handleAddTask}>添加</button>
      </div>

      {/* 筛选控件 */}
      <div className="filter-bar">
        <span>筛选：</span>
        <button
          className={filterCompleted === 'all' ? 'active' : ''}
          onClick={() => setFilterCompleted('all')}
        >
          全部 ({tasks.length})
        </button>
        <button
          className={filterCompleted === 'active' ? 'active' : ''}
          onClick={() => setFilterCompleted('active')}
        >
          进行中 ({activeCount})
        </button>
        <button
          className={filterCompleted === 'done' ? 'active' : ''}
          onClick={() => setFilterCompleted('done')}
        >
          已完成 ({completedCount})
        </button>
      </div>

      {/* 任务列表 */}
      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          {filterCompleted === 'all' ? (
            <p>还没有任务，添加一个吧</p>
          ) : filterCompleted === 'active' ? (
            <p>所有任务都已完成</p>
          ) : (
            <p>没有已完成的任务</p>
          )}
        </div>
      ) : (
        <ul className="task-list">
          {filteredTasks.map(task => (
            <li key={task.id} className={`task-item priority-${task.priority}`}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggleTask(task.id)}
              />
              <span className={task.completed ? 'completed' : ''}>
                {task.text}
              </span>
              <span className={`priority-badge priority-${task.priority}`}>
                {task.priority === 'high' ? '高' :
                 task.priority === 'medium' ? '中' : '低'}
              </span>
              <button
                className="delete-btn"
                onClick={() => handleDeleteTask(task.id)}
              >
                删除
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskManager;