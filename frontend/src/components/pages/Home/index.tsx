import { use } from 'react';
import { apiGet } from '../../../api';
import Title from 'atoms/Title';
import Message from 'atoms/Message';
import Counter from 'molecules/Counter';
import TodoList from 'organisms/TodoList';
import './index.css';

type TTestResponse = { message: string };

const testPromise = apiGet<TTestResponse>('/test').catch(
  (e: Error): TTestResponse => ({ message: `Error: ${e.message}` }),
);

const Home = () => {
  const data = use(testPromise);

  return (
    <div className="home">
      <Title>Home</Title>
      <Message>{data.message}</Message>
      <Counter />
      <TodoList />
    </div>
  );
};

export default Home;
