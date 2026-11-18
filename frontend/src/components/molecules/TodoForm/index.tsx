import { useState, type FormEvent } from 'react';
import Button from 'atoms/Button';
import Input from 'atoms/Input';
import { useTodosStore } from 'store';
import './index.css';

const TodoForm = () => {
  const [text, setText] = useState('');
  const addTodo = useTodosStore((state) => state.addTodo);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    addTodo(trimmed);
    setText('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <Input value={text} onChange={setText} placeholder="What needs doing?" />
      <Button type="submit">Add</Button>
    </form>
  );
};

export default TodoForm;
