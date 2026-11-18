import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type TTodo = {
  id: string;
  text: string;
  done: boolean;
};

type TTodosState = {
  todos: TTodo[];
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  removeTodo: (id: string) => void;
  clearDone: () => void;
};

export const useTodosStore = create<TTodosState>()(
  persist(
    (set) => ({
      todos: [],
      addTodo: (text) =>
        set((state) => ({
          todos: [...state.todos, { id: crypto.randomUUID(), text, done: false }],
        })),
      toggleTodo: (id) =>
        set((state) => ({
          todos: state.todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)),
        })),
      removeTodo: (id) =>
        set((state) => ({ todos: state.todos.filter((todo) => todo.id !== id) })),
      clearDone: () => set((state) => ({ todos: state.todos.filter((todo) => !todo.done) })),
    }),
    // Saved to localStorage under this key, so todos survive a reload.
    { name: 'todos' },
  ),
);
