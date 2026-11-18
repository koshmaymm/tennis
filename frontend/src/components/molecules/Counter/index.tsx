import Button from 'atoms/Button';
import { useCounterStore } from 'store';
import './index.css';

const Counter = () => {
  const count = useCounterStore((state) => state.count);
  const increment = useCounterStore((state) => state.increment);
  const decrement = useCounterStore((state) => state.decrement);
  const reset = useCounterStore((state) => state.reset);

  return (
    <div className="counter">
      <Button onClick={decrement}>−</Button>
      <span className="counter__value">{count}</span>
      <Button onClick={increment}>+</Button>
      <Button onClick={reset}>Reset</Button>
    </div>
  );
};

export default Counter;
