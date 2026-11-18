import Button from 'atoms/Button';
import { useTodosStore, type TTodo } from 'store';
import './index.css';

type TTodoItemProps = { todo: TTodo };

const TodoItem = ({ todo }: TTodoItemProps) => {
  const toggleTodo = useTodosStore((state) => state.toggleTodo);
  const removeTodo = useTodosStore((state) => state.removeTodo);

  return (
    <li className="todo-item">
      <label className="todo-item__label">
        <input
          type="checkbox"
          className="todo-item__checkbox"
          checked={todo.done}
          onChange={() => toggleTodo(todo.id)}
        />
        <span className={todo.done ? 'todo-item__text todo-item__text--done' : 'todo-item__text'}>
          {todo.text}
        </span>
      </label>
      <Button onClick={() => removeTodo(todo.id)}>×</Button>
    </li>
  );
};

export default TodoItem;
