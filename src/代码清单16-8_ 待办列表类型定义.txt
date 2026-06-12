// src/types/todo.ts

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
}

export type FilterStatus = 'all' | 'active' | 'completed';
export type SortField = 'createdAt' | 'priority';

export interface TodoListProps {
  initialTodos?: Todo[];
  onTodoAdd: (title: string, priority: Todo['priority']) => void;
  onTodoToggle: (id: string) => void;
  onTodoDelete: (id: string) => void;
}

export interface TodoFilters {
  status: FilterStatus;
  sort: SortField;
}