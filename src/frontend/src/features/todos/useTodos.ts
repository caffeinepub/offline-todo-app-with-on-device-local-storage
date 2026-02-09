import { useState, useEffect } from 'react';
import { Todo } from './types';
import { storage } from './storage';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load todos from storage on mount
  useEffect(() => {
    const loadedTodos = storage.load();
    setTodos(loadedTodos);
    setIsLoaded(true);
  }, []);

  // Save todos to storage whenever they change (after initial load)
  useEffect(() => {
    if (isLoaded) {
      storage.save(todos);
    }
  }, [todos, isLoaded]);

  const addTodo = (title: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      createdAt: Date.now()
    };
    setTodos(prev => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(prev => prev.filter(todo => !todo.completed));
  };

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted
  };
}
