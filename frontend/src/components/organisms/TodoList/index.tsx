import Button from 'atoms/Button';
import TodoForm from 'molecules/TodoForm';
import TodoItem from 'molecules/TodoItem';
import { useTodosStore } from 'store';
import './index.css';

const TodoList = () => {
  const todos = useTodosStore((state) => state.todos);
  const clearDone = useTodosStore((state) => state.clearDone);
  const left = todos.filter((todo) => !todo.done).length;

  return (
    <section className="todo-list">
      <TodoForm />
      {todos.length > 0 && (
        <>
          <ul className="todo-list__items">
            {todos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </ul>
          <div className="todo-list__footer">
            <span className="todo-list__count">{left} left</span>
            <Button onClick={clearDone}>Clear done</Button>
          </div>
        </>
      )}
    </section>
  );
};

export default TodoList;
